// src/services/pricingService.js

const pricing = {
  aws: {
    cpu: 0.05,
    ram: 0.02,
    storage: 0.005,
  },
  gcp: {
    cpu: 0.04,
    ram: 0.025,
    storage: 0.006,
  },
  azure: {
    cpu: 0.045,
    ram: 0.022,
    storage: 0.004,
  },
};

export const getCloudQuotes = (input) => {
  const { cpu, ram, storage } = input;

  const awsCost = (cpu * pricing.aws.cpu) + (ram * pricing.aws.ram) + (storage * pricing.aws.storage);
  const gcpCost = (cpu * pricing.gcp.cpu) + (ram * pricing.gcp.ram) + (storage * pricing.gcp.storage);
  const azureCost = (cpu * pricing.azure.cpu) + (ram * pricing.azure.ram) + (storage * pricing.azure.storage);

  return [
    { provider: 'AWS', cost: awsCost * 730, details: '...' },
    { provider: 'GCP', cost: gcpCost * 730, details: '...' },
    { provider: 'Azure', cost: azureCost * 730, details: '...' },
  ];
};