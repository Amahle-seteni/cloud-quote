// src/utils/api.js

// A reusable function to fetch data from cloud providers
export const fetchCloudData = async (provider, serviceType, config) => {
  let apiUrl;

  // Replace these with actual API endpoints
  if (provider === 'aws') {
    apiUrl = `https://aws-pricing-api.com/v1/${serviceType}`;
  } else if (provider === 'gcp') {
    apiUrl = `https://gcp-pricing-api.com/v1/${serviceType}`;
  } else {
    // Default to Azure
    apiUrl = `https://azure-pricing-api.com/v1/${serviceType}`;
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST', // or 'GET' depending on the API
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(config),
    });

    if (!response.ok) {
      throw new Error(`Error fetching from ${provider}: ${response.statusText}`);
    }

    const data = await response.json();

    // Format the response to match your app's needs
    return {
      provider,
      cost: data.estimatedCost || 0,
      details: data.description || 'No details provided',
    };
  } catch (error) {
    console.error(`API call failed for ${provider}:`, error);
    return {
      provider,
      cost: 0,
      details: 'Error fetching data',
    };
  }
};

//
// src/utils/api.js
import { PricingClient, GetProductsCommand } from "@aws-sdk/client-pricing";

// Reusable function to fetch data from AWS
export const fetchAwsData = async (config) => {
    // You would load your credentials from an environment file here
    // For a simple hackathon demo, you might temporarily use them directly, but be careful!
    const client = new PricingClient({ region: "us-east-1" }); // Choose the correct region

    const command = new GetProductsCommand({
        ServiceCode: "AmazonEC2", // Example for EC2
        Filters: [
            {
                Type: "TERM_MATCH",
                Field: "instanceType",
                Value: config.instanceType, // For example, "t2.micro"
            },
            // Add more filters for CPU, RAM, etc.
        ],
        // You will need to format your user's input to match the API's fields
    });

    try {
        const data = await client.send(command);
        // We'll log the data here to check it!
        console.log("AWS Data received:", data); 
        // Return a clean object for your app to use
        return { provider: 'AWS', cost: 100, details: "..." };
    } catch (error) {
        console.error("AWS API call failed:", error);
        return null;
    }
};

// You would create a similar function for GCP using their API client or a direct fetch call.

// Add this new function to your existing api.js file

export const fetchGcpData = async (config, apiKey) => {
    // NOTE: This is a simplified URL. You will need to find the specific SKU (ID) for the service you're quoting.
    // For example, an SKU for a virtual machine might look like 'E2-standard-2'.
    const apiUrl = `https://cloudbilling.googleapis.com/v1/services/6F81-5844-456A/skus?key=${apiKey}`;

    // The 'config' object from your app will need to be translated to the correct GCP format
    const payload = {
        // You will build a request body based on the API documentation for the specific service
    };

    try {
        const response = await fetch(apiUrl, {
            method: 'GET', // or 'POST' depending on the specific API call
            headers: {
                'Content-Type': 'application/json',
            },
            // body: JSON.stringify(payload), // You might not need a body for simple requests
        });

        if (!response.ok) {
            throw new Error(`Error fetching from GCP: ${response.statusText}`);
        }

        const data = await response.json();
        // This is where you'll see the data in your console
        console.log("GCP Data received:", data); 

        // Return a simplified object for your app to use
        return { provider: 'GCP', cost: 120, details: "..." };

    } catch (error) {
        console.error("GCP API call failed:", error);
        return null;
    }
};