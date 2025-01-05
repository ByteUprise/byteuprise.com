import React from 'react';
import { Plus, Check, Clock } from 'lucide-react';

const ByteUpriseLanding = () => {
  return (
    <div className="bg-black min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-white text-5xl font-bold text-center mb-6">
          Empowering Businesses With ByteUprise Innovation
        </h1>
        
        <p className="text-gray-300 text-center text-xl mb-12 max-w-4xl mx-auto">
          Discover our cutting-edge solutions designed to streamline operations, enhance customer experiences, and drive growth. From ERP systems to AI-powered support, ByteUprise is your partner in shaping the future of business.
        </p>

        <div className="rounded-3xl border border-purple-600/20 bg-black p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Accordion */}
          <div className="space-y-4">
            <AccordionItem 
              title="ERP Solution: Streamline Your Business Operations"
            />
            <AccordionItem 
              title="Customer Support (Coming Soon): Revolutionizing Customer Interaction"
            />
            <AccordionItem 
              title="AI Solutions (Coming Soon): Unlock the Power of Artificial Intelligence"
            />
            <AccordionItem 
              title="Ride Sharing"
            />
            <AccordionItem 
              title="MedBot"
            />
            <AccordionItem 
              title="More"
            />
          </div>

          {/* Right Column - Workflow UI */}
          <div className="bg-gray-900 rounded-xl p-4">
            <div className="flex items-center justify-between mb-4 text-sm text-gray-400">
              <div>45,167 workflow runs</div>
              <div className="flex gap-4">
                <span>Event</span>
                <span>Status</span>
                <span>Branch</span>
                <span>Actor</span>
              </div>
            </div>

            {/* Workflow Items */}
            {[
              "Fix IE12 incompatibilities",
              "Accessibility tests",
              "Update changelog and release notes",
              "Migrate to latest Storybook",
              "Fix IE11 incompatibilities"
            ].map((title) => (
              <WorkflowItem 
                key={title}
                title={title}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AccordionItem = ({ title }) => (
  <div className="flex items-center justify-between p-4 text-white border-b border-gray-800">
    <span>{title}</span>
    <Plus className="w-5 h-5" />
  </div>
);

const WorkflowItem = ({ title }) => (
  <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg mb-2">
    <div className="flex items-center gap-3">
      <Check className="w-4 h-4 text-green-500" />
      <span className="text-white">{title}</span>
    </div>
    <div className="flex items-center gap-2 text-gray-400 text-sm">
      <Clock className="w-4 h-4" />
      <span>1 hour ago</span>
      <span>5m 40s</span>
    </div>
  </div>
);

export default ByteUpriseLanding;