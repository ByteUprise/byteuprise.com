import React from 'react';
import { Users, Bell, Anchor } from "lucide-react";

const TechHero = () => {
  return (
    <div className="bg-black min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-white text-5xl font-bold mb-10">
          Where Technology Meets Business Excellence
        </h1>

        <div className="rounded-3xl border border-purple-600/20 bg-black/90 p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Column */}
            <div>
              <h2 className="text-white text-5xl font-bold leading-tight mb-6">
                Stay connected with <br />
                Our cloud software
              </h2>
              <p className="text-gray-400 mb-16">
                Streamline and manage your department's service delivery end-to-end, and enable digital transformation in a matter of days, not years.
              </p>

              <div className="flex gap-16">
                <div>
                  <h3 className="text-fuchsia-500 text-4xl font-bold">1.0m</h3>
                  <p className="text-gray-400">Total sales</p>
                </div>
                <div>
                  <h3 className="text-fuchsia-500 text-4xl font-bold">7m+</h3>
                  <p className="text-gray-400">Total revenue</p>
                </div>
                <div>
                  <h3 className="text-fuchsia-500 text-4xl font-bold">2100+</h3>
                  <p className="text-gray-400">Happy Customer</p>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-12">
              <div className="flex gap-4">
                <Users className="w-6 h-6 text-white" />
                <div>
                  <h3 className="text-white text-xl font-semibold mb-2">Multiple user support</h3>
                  <p className="text-gray-400">
                    Streamline and manage your department's service delivery end-to-end, and enable digital transformation in a matter of days, not years.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Bell className="w-6 h-6 text-white" />
                <div>
                  <h3 className="text-white text-xl font-semibold mb-2">Push notification</h3>
                  <p className="text-gray-400">
                    Streamline and manage your department's service delivery end-to-end, and enable digital transformation in a matter of days, not years.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Anchor className="w-6 h-6 text-white" />
                <div>
                  <h3 className="text-white text-xl font-semibold mb-2">Track from everywhere</h3>
                  <p className="text-gray-400">
                    Streamline and manage your department's service delivery end-to-end, and enable digital transformation in a matter of days, not years.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechHero;