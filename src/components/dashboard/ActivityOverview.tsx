import MentalHealthOverview from "./MentalHealthOverview";
import NextTherapySession from "./NextTherapySession"; // Updated name for consistency

function ActivityOverview() {
  return (
    <div className="container mx-auto px-4 py-8 sm:py-10 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Mental Health Overview (Spans 2 columns on large screens) */}
        <div className="lg:col-span-2">
          <MentalHealthOverview />
        </div>
        {/* Next Therapy Session */}
        <div className="lg:col-span-1">
          <NextTherapySession />
        </div>
      </div>
    </div>
  );
}

export default ActivityOverview;