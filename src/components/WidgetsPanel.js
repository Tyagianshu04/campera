import React from 'react';
import DeadlineWidget from './DeadlineWidget';
import EventsWidget from './EventsWidget';

const WidgetsPanel = () => {
  return (
    <div className="space-y-6">
      <DeadlineWidget />
      <EventsWidget />
    </div>
  );
};

export default WidgetsPanel;
