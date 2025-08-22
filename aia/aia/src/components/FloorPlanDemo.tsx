import React from 'react';
import { GroundFloorPlan, FirstFloorPlan, SecondFloorPlan } from './FloorPlans';

export const FloorPlanDemo: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-cyan-400">
          Admin Block Floor Plans
        </h1>
        <p className="text-center text-slate-400 mb-12">
          Interactive floor plan simulations matching the cyber/neon theme
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Ground Floor */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-amber-400 text-center">Ground Floor</h2>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 h-96">
              <GroundFloorPlan />
            </div>
            <div className="text-sm text-slate-400 text-center">
              <p>• Conference Room A</p>
              <p>• Server Room</p>
              <p>• Open Workspace</p>
              <p>• Main Corridor</p>
              <p>• Kitchen & Break Area</p>
              <p>• Stairs</p>
              <p>• Utility Room</p>
              <p>• Main Entrance</p>
            </div>
          </div>

          {/* First Floor */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-cyan-400 text-center">First Floor</h2>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 h-96">
              <FirstFloorPlan />
            </div>
            <div className="text-sm text-slate-400 text-center">
              <p>• Executive Office</p>
              <p>• Meeting Room B</p>
              <p>• Research Lab</p>
              <p>• Corridor</p>
              <p>• Balcony</p>
            </div>
          </div>

          {/* Second Floor */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-red-400 text-center">Second Floor</h2>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 h-96">
              <SecondFloorPlan />
            </div>
            <div className="text-sm text-slate-400 text-center">
              <p>• Data Center</p>
              <p>• Storage Room</p>
              <p>• HVAC Room</p>
              <p>• Emergency Exit</p>
              <p>• Stairwells</p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-400">
              <div>
                <p className="font-medium text-white mb-2">Cyber Theme</p>
                <p>Neon colors, glassmorphism, grid patterns</p>
              </div>
              <div>
                <p className="font-medium text-white mb-2">Room Positioning</p>
                <p>Matches exact coordinates from code</p>
              </div>
              <div>
                <p className="font-medium text-white mb-2">Interactive</p>
                <p>Ready for marker overlays and tooltips</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloorPlanDemo;
