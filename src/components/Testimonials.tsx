import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section className="bg-background text-text py-20">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-secondary p-6 rounded">
            <p className="text-lg mb-4">"AI Analytics has transformed the way we make decisions. It's incredibly user-friendly and provides deep insights that we couldn't get elsewhere."
            </p>
            <div className="flex items-center">
              <img src="https://via.placeholder.com/50" alt="Customer 1" className="w-12 h-12 rounded-full mr-4" />
              <div>
                <h3 className="text-lg font-bold">John Doe</h3>
                <p className="text-sm">CEO, ABC Corp</p>
              </div>
            </div>
          </div>
          <div className="bg-secondary p-6 rounded">
            <p className="text-lg mb-4">"The custom dashboards are a game-changer. We can now track our key metrics in real-time and make informed decisions quickly."
            </p>
            <div className="flex items-center">
              <img src="https://via.placeholder.com/50" alt="Customer 2" className="w-12 h-12 rounded-full mr-4" />
              <div>
                <h3 className="text-lg font-bold">Jane Smith</h3>
                <p className="text-sm">CTO, XYZ Inc</p>
              </div>
            </div>
          </div>
          <div className="bg-secondary p-6 rounded">
            <p className="text-lg mb-4">"AI Analytics has transformed the way we make decisions. It's incredibly user-friendly and provides deep insights that we couldn't get elsewhere."
            </p>
            <div className="flex items-center">
              <img src="https://via.placeholder.com/50" alt="Customer 3" className="w-12 h-12 rounded-full mr-4" />
              <div>
                <h3 className="text-lg font-bold">John Doe</h3>
                <p className="text-sm">CEO, ABC Corp</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
