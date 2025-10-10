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

/**
 * Calculates monthly cost for a single provider
 * @param {string} provider - 'aws', 'gcp', or 'azure'
 * @param {number} cpu - CPU units
 * @param {number} ram - RAM in GB
 * @param {number} storage - Storage in GB
 * @param {boolean} isUrgent - Optional urgency flag
 * @returns {number} Monthly cost
 */
export const calculateQuote = (provider, cpu, ram, storage, isUrgent = false) => {
  const rates = pricing[provider];
  if (!rates) throw new Error(`Invalid provider: ${provider}`);

  const baseCost =
    cpu * rates.cpu +
    ram * rates.ram +
    storage * rates.storage;

  const urgencyFee = isUrgent ? 20 : 0;
  return (baseCost * 730) + urgencyFee; // 730 = hours/month
};

/**
 * Returns quotes for all providers
 * @param {object} input - { cpu, ram, storage, isUrgent }
 * @returns {Array} List of quote objects
 */
export const getCloudQuotes = (input) => {
  const { cpu, ram, storage, isUrgent = false } = input;

  return [
    {
      provider: 'AWS',
      cost: calculateQuote('aws', cpu, ram, storage, isUrgent),
      details: `Includes urgency fee: ${isUrgent ? 'Yes' : 'No'}`,
    },
    {
      provider: 'GCP',
      cost: calculateQuote('gcp', cpu, ram, storage, isUrgent),
      details: `Includes urgency fee: ${isUrgent ? 'Yes' : 'No'}`,
    },
    {
      provider: 'Azure',
      cost: calculateQuote('azure', cpu, ram, storage, isUrgent),
      details: `Includes urgency fee: ${isUrgent ? 'Yes' : 'No'}`,
    },
  ];
};