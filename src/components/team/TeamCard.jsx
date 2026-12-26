export default function TeamCard({ member }) {
  return (
    <li className="group flex w-full mt-5 items-center gap-4 rounded-xl border border-white/5 bg-card p-4 transition-all duration-300 hover:border-white/15 hover:bg-white/[0.04]">

      {/* Small Profile Picture */}
      {member.image ? (
        <img
          src={member.image}
          alt={member.name}
          className="h-16 w-16 shrink-0 rounded-full object-cover border border-white/10"
        />
      ) : (
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-2xl font-bold text-white/50">
          {member.name[0]}
        </div>
      )}

      {/* Member Details */}
      <div className="min-w-0 flex flex-col gap-1">
        <h3 className="truncate text-base font-bold text-white">
          {member.name}
        </h3>

        <p className="text-sm text-white/60">
          {member.role}
        </p>

        <span className="text-[10px] uppercase tracking-widest text-blue-400">
          {member.group}
        </span>
      </div>

    </li>
  );
}
