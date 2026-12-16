import { Router } from 'express';
import { protect } from '../middleware/auth.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import Project from '../models/Project.js';
import Service from '../models/Service.js';
import Incident from '../models/Incident.js';
import Deployment from '../models/Deployment.js';
import AuditLog from '../models/AuditLog.js';

const router = Router();
router.use(protect);

router.get('/', asyncHandler(async (req, res) => {
  const projects = await Project.find({ owner: req.user._id }).select('_id');
  const projectIds = projects.map(project => project._id);
  const services = await Service.find({ project: { $in: projectIds } });
  const serviceIds = services.map(service => service._id);

  const incidentFilter = {
    $or: [{ createdBy: req.user._id }, { service: { $in: serviceIds } }]
  };
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setHours(0, 0, 0, 0);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

  const [incidents, deployments, deploymentCount, recentActivity, trendRecords] = await Promise.all([
    Incident.find(incidentFilter),
    Deployment.find({ project: { $in: projectIds } })
      .sort({ createdAt: -1 }).limit(6).populate('project', 'name'),
    Deployment.countDocuments({ project: { $in: projectIds } }),
    AuditLog.find({ actor: req.user._id }).sort({ createdAt: -1 }).limit(8),
    Deployment.find({
      project: { $in: projectIds },
      createdAt: { $gte: sevenDaysAgo }
    }).select('createdAt')
  ]);

  const openIncidents = incidents.filter(incident => incident.status !== 'resolved');
  const deploymentTrend = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(sevenDaysAgo);
    day.setDate(sevenDaysAgo.getDate() + index);
    const key = day.toISOString().slice(0, 10);
    return {
      date: key,
      day: day.toLocaleDateString('en-US', { weekday: 'short' }),
      deploys: trendRecords.filter(record =>
        new Date(record.createdAt).toISOString().slice(0, 10) === key
      ).length
    };
  });

  res.json({
    success: true,
    data: {
      metrics: {
        projects: projects.length,
        services: services.length,
        healthyServices: services.filter(service => service.status === 'healthy').length,
        openIncidents: openIncidents.length,
        criticalIncidents: openIncidents.filter(incident => incident.severity === 'critical').length,
        averageUptime: services.length
          ? Number((services.reduce((total, service) => total + service.uptime, 0) / services.length).toFixed(2))
          : 0,
        deployments: deploymentCount
      },
      serviceHealth: services.map(service => ({
        name: service.name,
        status: service.status,
        uptime: service.uptime,
        latency: service.latency,
        cpu: service.cpu,
        memory: service.memory
      })),
      recentDeployments: deployments,
      deploymentTrend,
      recentActivity
    }
  });
}));

export default router;
