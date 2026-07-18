import { readdir } from 'node:fs/promises'
import { join } from 'node:path'

export async function Sidebar() {
  let skills: string[] = []
  try {
    const skillsDir = join(process.cwd(), 'agent', 'skills')
    const entries = await readdir(skillsDir, { withFileTypes: true })
    skills = entries
      .filter((e) => e.isDirectory() && !e.name.startsWith('_'))
      .map((e) => e.name)
  } catch (error) {
    console.error('Failed to read skills directory:', error)
  }

  return (
    <aside className="w-64 border-r border-green-900/50 bg-green-950/10 flex flex-col hidden md:flex font-mono text-sm">
      <div className="p-4 border-b border-green-900/50">
        <h2 className="text-green-500 font-bold tracking-widest uppercase text-xs">EVE SYSTEM</h2>
        <div className="text-green-700 text-[10px] mt-1">STATUS: ONLINE</div>
      </div>
      
      <div className="p-4 flex-1 overflow-y-auto">
        <h3 className="text-green-600/70 uppercase text-xs font-bold mb-3 tracking-widest">Active Skills</h3>
        {skills.length === 0 ? (
          <div className="text-green-800/50 text-xs italic">No skills registered</div>
        ) : (
          <ul className="space-y-2">
            {skills.map((skill) => (
              <li key={skill} className="flex items-center gap-2 text-green-500/80">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
                {skill}
              </li>
            ))}
          </ul>
        )}
      </div>
      
      <div className="p-4 border-t border-green-900/50 text-xs text-green-700/50">
        v0.1.0 // Core Memory
      </div>
    </aside>
  )
}
