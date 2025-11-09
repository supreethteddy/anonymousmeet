
export const StatsSection = () => {
  return (
    <section className="bg-amber-700 text-white">
      <div className="text-center py-8">
        <h2 className="text-4xl font-bold mb-2">3,000+</h2>
        <p className="text-amber-100">Strangers brought together</p>
      </div>
      
      <div className="border-t border-amber-600">
        <div className="grid grid-cols-3 divide-x divide-amber-600">
          <div className="text-center py-6">
            <h3 className="text-2xl font-bold mb-1">12</h3>
            <p className="text-amber-100 text-sm">Cities</p>
          </div>
          <div className="text-center py-6">
            <h3 className="text-2xl font-bold mb-1">500+</h3>
            <p className="text-amber-100 text-sm">Nova Meetups</p>
          </div>
          <div className="text-center py-6">
            <h3 className="text-2xl font-bold mb-1">3</h3>
            <p className="text-amber-100 text-sm">Countries</p>
          </div>
        </div>
      </div>
    </section>
  );
};
