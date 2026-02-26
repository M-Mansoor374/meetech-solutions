
import React from 'react'

const ProfileView = ({ name, email, role, id, initials }) => {
  return (
       <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="bg-bg-surface p-8 rounded-3xl border border-border-default flex items-center gap-8">
                 <div className="w-32 h-32 rounded-3xl bg-bg-card overflow-hidden relative group border border-border-subtle">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Dianne" alt="Profile" />
                      <button className="absolute inset-0 bg-text-primary/40 text-text-inverse opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                           <Edit3 size={20} />
                      </button>
                 </div>
                 <div>
                      <h3 className="text-2xl font-bold text-text-primary">{name}</h3>
                      <p className="text-text-muted mb-4">Client Account • Since 2026</p>
                      <div className="flex gap-3">
                           <button className="px-4 py-2 bg-accent-muted text-accent font-bold rounded-lg text-xs hover:bg-accent/10 transition-colors">Edit Profile</button>
                           <button className="px-4 py-2 border border-border-default text-text-body font-bold rounded-lg text-xs hover:bg-bg-subtle transition-colors">Log Out</button>
                      </div>
                 </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="bg-bg-surface p-6 rounded-3xl border border-border-default">
                      <h4 className="font-bold mb-6 text-text-primary">Account Settings</h4>
                      <div className="space-y-4">
                           {[
                                { label: 'Notifications', value: 'On', icon: Bell },
                                { label: 'Privacy Policy', value: 'Standard', icon: Settings },
                                { label: 'Connected Apps', value: '3 Active', icon: ExternalLink },
                           ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-3 hover:bg-bg-subtle rounded-xl cursor-pointer transition-colors group">
                                     <div className="flex items-center gap-3">
                                          <item.icon size={18} className="text-text-disabled group-hover:text-accent" />
                                          <span className="text-sm text-text-body">{item.label}</span>
                                     </div>
                                     <span className="text-xs font-bold text-text-disabled">{item.value}</span>
                                </div>
                           ))}
                      </div>
                 </div>
                 <div className="bg-bg-surface p-6 rounded-3xl border border-border-default">
                      <h4 className="font-bold mb-6 text-text-primary">Billing Information</h4>
                      <div className="p-4 bg-bg-card rounded-2xl border border-border-subtle mb-4 text-center">
                           <p className="text-xs text-accent font-bold mb-1">Next Payment</p>
                           <p className="text-2xl font-black text-text-primary">$2,400.00</p>
                           <p className="text-[10px] text-text-muted mt-1 uppercase tracking-wider">Due May 1, 2024</p>
                      </div>
                      <button className="w-full py-3 bg-bg-surface border border-border-default rounded-xl text-sm font-bold text-text-body hover:bg-bg-subtle transition-colors">
                           View Invoices
                      </button>
                 </div>
            </div>
       </div>
  )
}

export default ProfileView

