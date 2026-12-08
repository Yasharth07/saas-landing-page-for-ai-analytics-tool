import React from 'react';

const Pricing: React.FC = () => {
  return (
    <section className="bg-background text-text py-20">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-secondary p-6 rounded">
            <h3 className="text-xl font-bold mb-2">Basic</h3>
            <p className="text-lg mb-4">$19/month</p>
            <ul className="list-disc pl-4">
              <li>10 GB Storage</li>
              <li>10 Users</li>
              <li>Basic Analytics</li>
            </ul>
            <button className="bg-primary text-white px-6 py-3 rounded hover:bg-secondary">Sign Up</button>
          </div>
          <div className="bg-secondary p-6 rounded">
            <h3 className="text-xl font-bold mb-2">Pro</h3>
            <p className="text-lg mb-4">$49/month</p>
            <ul className="list-disc pl-4">
              <li>50 GB Storage</li>
              <li>50 Users</li>
              <li>Advanced Analytics</li>
              <li>Custom Dashboards</li>
            </ul>
            <button className="bg-primary text-white px-6 py-3 rounded hover:bg-secondary">Sign Up</button>
          </div>
          <div className="bg-secondary p-6 rounded">
            <h3 className="text-xl font-bold mb-2">Enterprise</h3>
            <p className="text-lg mb-4">$99/month</p>
            <ul className="list-disc pl-4">
              <li>Unlimited Storage</li>
              <li>Unlimited Users</li>
              <li>Advanced Analytics</li>
              <li>Custom Dashboards</li>
              <li>Priority Support</li>
            </ul>
            <button className="bg-primary text-white px-6 py-3 rounded hover:bg-secondary">Sign Up</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
