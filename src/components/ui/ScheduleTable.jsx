export default function ScheduleTable({ data, glassColor }) {
  return (
    <div
      className={`w-full rounded-xl border border-white/10 backdrop-blur-md ${glassColor}`}
    >
      <table className="w-full text-left text-white">
        
        {/* Header */}
        <thead className="text-gray-400 text-sm border-b border-white/10">
          <tr>
            <th className="p-4">Class</th>
            <th>Type</th>
            <th>Day</th>
            <th>Time</th>
            <th>Duration</th>
            <th>Trainer</th>
            <th>Spots</th>
            <th></th>
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {data.map((item, i) => (
            <tr
              key={i}
              className="border-b border-white/5 hover:bg-white/5 transition"
            >
              <td className="p-4 font-medium">{item.name}</td>

              <td>
                <span className="px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300">
                  {item.type}
                </span>
              </td>

              <td>{item.day}</td>
              <td>{item.time}</td>
              <td>{item.duration}</td>
              <td>{item.trainer}</td>

              <td>
                <span className="px-3 py-1 text-xs rounded-full bg-yellow-500/20 text-yellow-300">
                  {item.spots} left
                </span>
              </td>

              <td className="text-green-400 cursor-pointer hover:underline">
                Book
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}