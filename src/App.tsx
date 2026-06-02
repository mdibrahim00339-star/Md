/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Plus, 
  Scissors, 
  Trash2, 
  Download, 
  Layers, 
  Video, 
  Type, 
  Music, 
  Image as ImageIcon,
  Settings,
  ChevronRight,
  Maximize2,
  Volume2,
  Cloud,
  LogOut,
  User as UserIcon,
  CircleDashed,
  Cpu,
  Palette,
  Timer,
  Eye,
  EyeOff,
  Link as LinkIcon,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project, MediaAsset, VideoClip, Track } from './types';
import { INITIAL_PROJECT, DEFAULT_ASSETS } from './constants';
import { auth, signInWithGoogle } from './lib/firebase';
import { firebaseService } from './lib/firebaseService';
import { onAuthStateChanged, User } from 'firebase/auth';

// --- Components ---

// 1. Asset Library
const AssetLibrary = ({ assets, onAddClip, project }: { assets: MediaAsset[], onAddClip: (asset: MediaAsset) => void, project: Project }) => {
  const [activeTab, setActiveTab] = useState<'media' | 'text' | 'effects' | 'links'>('media');
  
  return (
    <div className="flex flex-col h-full bg-[#1A1A1A] border-r border-[#333]">
      <div className="flex bg-[#111] border-b border-[#333]">
        <button 
          onClick={() => setActiveTab('media')}
          className={`flex-1 py-3 text-[9px] font-bold tracking-tighter uppercase transition-colors ${activeTab === 'media' ? 'text-orange-500 border-b-2 border-orange-500' : 'text-gray-500 hover:text-gray-300'}`}
        >
          Media
        </button>
        <button 
          onClick={() => setActiveTab('text')}
          className={`flex-1 py-3 text-[9px] font-bold tracking-tighter uppercase transition-colors ${activeTab === 'text' ? 'text-orange-500 border-b-2 border-orange-500' : 'text-gray-500 hover:text-gray-300'}`}
        >
          Text
        </button>
        <button 
          onClick={() => setActiveTab('effects')}
          className={`flex-1 py-3 text-[9px] font-bold tracking-tighter uppercase transition-colors ${activeTab === 'effects' ? 'text-orange-500 border-b-2 border-orange-500' : 'text-gray-500 hover:text-gray-300'}`}
        >
          Effects
        </button>
        <button 
          onClick={() => setActiveTab('links')}
          className={`flex-1 py-3 text-[9px] font-bold tracking-tighter uppercase transition-colors ${activeTab === 'links' ? 'text-orange-500 border-b-2 border-orange-500' : 'text-gray-500 hover:text-gray-300'}`}
        >
          Links
        </button>
      </div>

      <div className="p-4 border-bottom border-[#333] flex justify-between items-center bg-[#1A1A1A]">
        <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
          {activeTab === 'media' ? 'Media Assets' : activeTab === 'text' ? 'Text Templates' : activeTab === 'effects' ? 'Visual Effects' : 'Project Shortcuts'}
        </h2>
        <button className="p-1 hover:bg-gray-800 rounded transition-colors text-gray-400">
          <Plus size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 grid grid-cols-2 gap-2 content-start">
        {activeTab === 'media' && assets.filter(a => a.type !== 'text').map((asset) => (
          <div 
            key={asset.id} 
            className="group relative aspect-video bg-black rounded overflow-hidden cursor-pointer border border-transparent hover:border-orange-500 transition-all shadow-lg"
            onClick={() => onAddClip(asset)}
          >
            {asset.thumbnail ? (
              <img src={asset.thumbnail} alt={asset.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-600">
                {asset.type === 'video' ? <Video size={24} /> : asset.type === 'audio' ? <Music size={24} /> : <ImageIcon size={24} />}
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
              <span className="text-[10px] text-white truncate w-full">{asset.name}</span>
            </div>
            <div className="absolute top-1 right-1 bg-black/60 px-1 rounded text-[8px] text-gray-300">
              {Math.floor(asset.duration / 60)}:{Math.floor(asset.duration % 60).toString().padStart(2, '0')}
            </div>
          </div>
        ))}

        {activeTab === 'text' && assets.filter(a => a.type === 'text').map((asset) => (
          <div 
            key={asset.id} 
            className="group relative aspect-video bg-gray-900 rounded overflow-hidden cursor-pointer border border-dashed border-gray-700 hover:border-orange-500 transition-all flex flex-col items-center justify-center p-2"
            onClick={() => onAddClip(asset)}
          >
            <Type size={20} className="text-gray-500 group-hover:text-orange-500 transition-colors mb-1" />
            <span className="text-[10px] text-gray-400 font-mono text-center">{asset.name}</span>
          </div>
        ))}

        {activeTab === 'effects' && (
          <div className="col-span-2 py-8 text-center bg-gray-900/30 rounded border border-dashed border-gray-800">
            <Layers size={24} className="mx-auto text-gray-700 mb-2" />
            <p className="text-[9px] text-gray-600 uppercase tracking-widest">DRAG AND DROP EFFECTS<br/>COMING SOON</p>
          </div>
        )}

        {/* Links Tab Content */}
        {activeTab === 'links' && (
          <div className="col-span-2 p-2 space-y-3">
             <header className="mb-4">
                <h3 className="text-[11px] font-black uppercase text-orange-500 tracking-tighter">Connection <span className="text-white">Hub</span></h3>
                <p className="text-[8px] text-gray-500 font-mono">External references & sharing</p>
             </header>
             <a href="#" className="flex items-center justify-between p-3 bg-gray-900/50 border border-gray-800 rounded-xl hover:border-orange-500/50 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500">
                    <Download size={16} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold">Download APK</div>
                    <div className="text-[8px] text-gray-500">Latest Android Build</div>
                  </div>
                </div>
                <ChevronRight size={14} className="text-gray-600 group-hover:text-orange-500" />
              </a>
              <a href="#" className="flex items-center justify-between p-3 bg-gray-900/50 border border-gray-800 rounded-xl hover:border-blue-500/50 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                    <Share2 size={16} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold">Social Community</div>
                    <div className="text-[8px] text-gray-500">Discord & Support</div>
                  </div>
                </div>
                <ChevronRight size={14} className="text-gray-600 group-hover:text-blue-500" />
              </a>
              <div className="pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1 h-3 bg-orange-500 rounded-full" />
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Shareable ID</span>
                </div>
                <div className="p-2 bg-black rounded border border-gray-800 font-mono text-[8px] text-gray-500 break-all select-all">
                  PROJECT_REF: {project.id}
                </div>
              </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 2. Timeline
const Timeline = ({ 
  project, 
  currentTime, 
  onTimeUpdate,
  onSelectClip,
  selectedClipId,
  isPlaying,
  onTogglePlayback,
  onSplit,
  onDelete
}: { 
  project: Project, 
  currentTime: number, 
  onTimeUpdate: (t: number) => void,
  onSelectClip: (id: string | null) => void,
  selectedClipId: string | null,
  isPlaying: boolean,
  onTogglePlayback: () => void,
  onSplit: () => void,
  onDelete: () => void
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const zoom = 10; // pixels per second

  // Automatically scroll horizontal timeline while playing if playhead goes beyond visible area
  useEffect(() => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const playheadX = currentTime * zoom;
    const scrollLeft = container.scrollLeft;
    const clientWidth = container.clientWidth;

    const rightThreshold = scrollLeft + clientWidth - 40; // 40px buffer from the right visible edge
    const leftThreshold = scrollLeft;

    if (playheadX > rightThreshold || playheadX < leftThreshold) {
      if (isPlaying) {
        // Keep playhead positioned at 10% from the left edge of visible container during playback
        container.scrollLeft = playheadX - (clientWidth * 0.1);
      } else {
        // If playhead jumps while paused, center it in the view
        container.scrollLeft = playheadX - (clientWidth / 2);
      }
    }
  }, [currentTime, isPlaying, zoom]);

  const handleTimelineClick = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    const rect = scrollRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + scrollRef.current.scrollLeft;
    onTimeUpdate(Math.max(0, x / zoom));
  };

  return (
    <div className="flex flex-col bg-[#111] border-t border-[#333] h-[300px]">
      {/* Timeline Controls */}
      <div className="h-10 border-bottom border-[#333] flex items-center px-4 justify-between bg-[#1A1A1A]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <button className="p-1 hover:bg-gray-800 rounded transition-colors text-gray-400">
              <SkipBack size={16} />
            </button>
            <button 
              className={`p-1.5 rounded-full transition-colors ${isPlaying ? 'bg-orange-500 text-black' : 'bg-gray-800 text-orange-500'}`}
              onClick={onTogglePlayback}
            >
              {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
            </button>
            <button className="p-1 hover:bg-gray-800 rounded transition-colors text-gray-400">
              <SkipForward size={16} />
            </button>
          </div>
          <div className="font-mono text-xs text-orange-500 font-bold tracking-widest bg-black px-2 py-1 rounded">
            {Math.floor(currentTime / 60).toString().padStart(2, '0')}:
            {Math.floor(currentTime % 60).toString().padStart(2, '0')}.
            {Math.floor((currentTime % 1) * 100).toString().padStart(2, '0')}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={onSplit}
            className="p-1.5 hover:bg-gray-800 rounded transition-colors text-gray-400 flex items-center gap-1 group disabled:opacity-30"
            disabled={!selectedClipId}
          >
            <Scissors size={14} className="group-hover:text-orange-500" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">Split</span>
          </button>
          <button 
            onClick={onDelete}
            className="p-1.5 hover:bg-gray-800 rounded transition-colors text-gray-400 flex items-center gap-1 group disabled:opacity-30"
            disabled={!selectedClipId}
          >
            <Trash2 size={14} className="group-hover:text-red-500" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">Delete</span>
          </button>
          <div className="w-[1px] h-4 bg-[#333] mx-1" />
          <button className="p-1.5 hover:bg-gray-800 rounded transition-colors text-gray-400">
            <Layers size={14} />
          </button>
        </div>
      </div>

      {/* Tracks Area */}
      <div className="flex-1 overflow-x-auto overflow-y-auto relative" ref={scrollRef}>
        <div 
          className="relative h-full" 
          style={{ width: project.duration * zoom }}
          onClick={handleTimelineClick}
        >
          {/* Ruler */}
          <div className="h-6 border-bottom border-[#333] bg-[#151515] flex sticky top-0 z-20">
            {Array.from({ length: Math.ceil(project.duration / 5) }).map((_, i) => (
              <div 
                key={i} 
                className="absolute border-l border-[#333] h-full pl-1 text-[9px] text-gray-600 font-mono"
                style={{ left: i * 5 * zoom }}
              >
                {i * 5}s
              </div>
            ))}
          </div>

          {/* Track Rows */}
          <div className="flex flex-col">
            {project.tracks.map((track) => (
              <div key={track.id} className="h-16 border-bottom border-gray-800/30 flex items-center group relative">
                {/* Track Clips */}
                {track.clips.map((clip) => (
                  <motion.div
                    key={clip.id}
                    layoutId={clip.id}
                    className={`absolute h-12 rounded-md flex items-center px-1 overflow-hidden cursor-pointer select-none border-2 ${
                      selectedClipId === clip.id ? 'border-orange-500 bg-orange-950/40' : 'border-gray-700 bg-gray-800/60'
                    }`}
                    style={{ 
                      left: clip.startTime * zoom, 
                      width: clip.duration * zoom,
                      zIndex: selectedClipId === clip.id ? 10 : 1
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectClip(clip.id);
                    }}
                  >
                    <div className="h-full w-1 bg-white/10 rounded-full mr-1" />
                    <span className="text-[10px] text-gray-200 font-medium truncate">{clip.name}</span>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>

          {/* Playhead */}
          <div 
            className="absolute top-0 bottom-0 w-[2px] bg-red-500 z-30 pointer-events-none shadow-[0_0_15px_rgba(239,68,68,0.8)] after:content-[''] after:absolute after:-top-1 after:-left-[5px] after:w-[12px] after:h-[12px] after:bg-red-500 after:rotate-45"
            style={{ left: currentTime * zoom }}
          />
        </div>
      </div>
    </div>
  );
};

// 3. Preview Player
const PreviewPlayer = ({ project, currentTime }: { project: Project, currentTime: number }) => {
  const activeClips = React.useMemo(() => {
    const clips: VideoClip[] = [];
    project.tracks.forEach(track => {
      track.clips.forEach(clip => {
        if (currentTime >= clip.startTime && currentTime <= clip.startTime + clip.duration) {
          clips.push(clip);
        }
      });
    });
    return clips.sort((a, b) => (a.layer || 0) - (b.layer || 0));
  }, [project.tracks, currentTime]);

  return (
    <div className="flex-1 flex flex-col bg-[#050505] relative overflow-hidden">
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <div className="px-2 py-1 bg-black/60 backdrop-blur-md border border-[#333] rounded text-[10px] font-mono text-gray-300">
          {project.width}x{project.height} @ {project.fps}FPS
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div 
          className="aspect-video bg-[#111] shadow-2xl relative shadow-orange-500/5 group overflow-hidden border border-[#222]"
          style={{ width: 'min(100%, 800px)' }}
        >
          {/* Active Clips Rendering */}
          <div className="absolute inset-0 flex items-center justify-center">
            {activeClips.length === 0 ? (
              <div className="text-gray-800 text-sm font-mono italic">
                Blank Project
              </div>
            ) : (
              activeClips.map(clip => (
                <motion.div
                  key={clip.id}
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: clip.properties.opacity,
                    scale: clip.properties.scale,
                    x: clip.properties.position.x,
                    y: clip.properties.position.y,
                    rotate: clip.properties.rotation,
                    filter: clip.properties.filter === 'none' ? 'none' : 
                            clip.properties.filter === 'grayscale' ? 'grayscale(1)' :
                            clip.properties.filter === 'sepia' ? 'sepia(1)' :
                            clip.properties.filter === 'blur' ? 'blur(10px)' :
                            clip.properties.filter === 'brightness' ? 'brightness(1.5)' :
                            clip.properties.filter === 'invert' ? 'invert(1)' : 'none'
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                   {clip.type === 'audio' && (
                     <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                        <div className="flex items-center gap-1">
                           {[...Array(8)].map((_, i) => (
                             <motion.div 
                                key={i}
                                animate={{ height: [10, Math.random() * 60 + 20, 10] }}
                                transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "easeInOut" }}
                                className="w-1 bg-orange-500 rounded-full"
                             />
                           ))}
                        </div>
                     </div>
                   )}
                   {clip.properties.text && (
                     <motion.div 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="p-4 rounded-lg text-2xl font-black text-center tracking-tighter shadow-2xl"
                        style={{ color: clip.properties.color || 'white', textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}
                     >
                        {clip.properties.text}
                     </motion.div>
                   )}
                </motion.div>
              ))
            )}
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>
      </div>

      <div className="h-14 bg-[#1A1A1A] border-top border-[#333] flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-white transition-colors">
            <Volume2 size={18} />
          </button>
          <div className="w-32 h-1 bg-[#333] rounded-full overflow-hidden">
            <div className="w-2/3 h-full bg-orange-500" />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-white transition-colors">
            <Maximize2 size={18} />
          </button>
          <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
            <span>RES: AUTO</span>
            <ChevronRight size={12} />
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. Inspector / Properties
const Inspector = ({ 
  selectedClip, 
  onAiAction,
  onUpdateProperties
}: { 
  selectedClip: VideoClip | null, 
  onAiAction: () => void,
  onUpdateProperties: (props: Partial<VideoClip['properties']>) => void
}) => {
  if (!selectedClip) {
    return (
      <div className="w-[300px] h-full bg-[#1A1A1A] border-l border-[#333] flex flex-col items-center justify-center p-12 text-center">
        <div className="p-4 bg-gray-900 rounded-full mb-4 opacity-50">
          <Settings size={24} className="text-gray-500" />
        </div>
        <p className="text-xs text-gray-600 font-medium uppercase tracking-widest font-mono">No Clip Selected</p>
        <p className="text-[10px] text-gray-700 mt-2">Select a clip on the timeline to edit its properties</p>
      </div>
    );
  }

  return (
    <div className="w-[300px] h-full bg-[#1A1A1A] border-l border-[#333] flex flex-col">
      <div className="p-4 border-bottom border-[#333]">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Properties</h2>
        <p className="text-[10px] text-orange-500 font-mono mt-1">{selectedClip.name}</p>
      </div>
      
      <div className="p-4 space-y-6 overflow-y-auto flex-1 custom-scrollbar text-gray-400">
        {/* Text Editor Segment */}
        {selectedClip.type === 'text' && (
          <section>
            <h3 className="text-[10px] font-bold text-gray-600 uppercase mb-4 tracking-tighter flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
              Content
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-[8px] text-gray-500 uppercase font-mono block mb-1">Text Content</label>
                <textarea 
                  className="w-full bg-black border border-[#333] text-gray-300 rounded px-2 py-1 text-[10px] font-mono focus:outline-none focus:border-orange-500 min-h-[60px]" 
                  value={selectedClip.properties.text || ''} 
                  onChange={(e) => onUpdateProperties({ text: e.target.value })}
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-[10px] text-gray-400 uppercase font-mono">Color</label>
                <input 
                  type="color" 
                  className="w-8 h-8 rounded bg-transparent border-none cursor-pointer" 
                  value={selectedClip.properties.color || '#ffffff'}
                  onChange={(e) => onUpdateProperties({ color: e.target.value })}
                 />
              </div>
            </div>
          </section>
        )}

        {/* Transform Segment */}
        <section>
          <h3 className="text-[10px] font-bold text-gray-600 uppercase mb-4 tracking-tighter flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
            Transform
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-[10px] text-gray-400 uppercase font-mono">Opacity</label>
              <div className="flex items-center gap-2">
                 <input 
                   type="range" 
                   className="w-24 accent-orange-500" 
                   value={selectedClip.properties.opacity * 100} 
                   onChange={(e) => onUpdateProperties({ opacity: parseInt(e.target.value) / 100 })} 
                 />
                 <span className="text-[10px] font-mono text-gray-300 w-8 text-right">{(selectedClip.properties.opacity * 100).toFixed(0)}%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-[10px] text-gray-400 uppercase font-mono">Scale</label>
              <div className="flex items-center gap-2">
                 <input 
                   type="range" 
                   className="w-24 accent-orange-500" 
                   value={selectedClip.properties.scale * 100} 
                   min="0" max="200" 
                   onChange={(e) => onUpdateProperties({ scale: parseInt(e.target.value) / 100 })} 
                 />
                 <span className="text-[10px] font-mono text-gray-300 w-8 text-right">{selectedClip.properties.scale.toFixed(1)}x</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[8px] text-gray-500 uppercase font-mono block mb-1">POS X</label>
                <input 
                  type="number" 
                  className="w-full bg-black border border-[#333] text-gray-300 rounded px-2 py-1 text-[10px] font-mono focus:outline-none focus:border-orange-500" 
                  value={selectedClip.properties.position.x} 
                  onChange={(e) => onUpdateProperties({ position: { ...selectedClip.properties.position, x: parseInt(e.target.value) || 0 } })}
                />
              </div>
              <div>
                <label className="text-[8px] text-gray-500 uppercase font-mono block mb-1">POS Y</label>
                <input 
                  type="number" 
                  className="w-full bg-black border border-[#333] text-gray-300 rounded px-2 py-1 text-[10px] font-mono focus:outline-none focus:border-orange-500" 
                  value={selectedClip.properties.position.y} 
                  onChange={(e) => onUpdateProperties({ position: { ...selectedClip.properties.position, y: parseInt(e.target.value) || 0 } })}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Speed Segment */}
        <section className="pt-6 border-t border-gray-800">
          <h3 className="text-[10px] font-bold text-gray-600 uppercase mb-4 tracking-tighter flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full" />
            Time & Speed
          </h3>
          <div className="flex items-center justify-between">
            <label className="text-[10px] text-gray-400 uppercase font-mono">Speed</label>
            <div className="flex items-center gap-2">
               <input 
                 type="range" 
                 className="w-24 accent-yellow-500" 
                 value={selectedClip.properties.speed * 10} 
                 min="1" max="50" 
                 onChange={(e) => onUpdateProperties({ speed: parseInt(e.target.value) / 10 })} 
               />
               <span className="text-[10px] font-mono text-gray-300 w-8 text-right">{selectedClip.properties.speed.toFixed(1)}x</span>
            </div>
          </div>
        </section>

        {/* Chroma Key & Background */}
        <section className="pt-6 border-t border-gray-800">
           <h3 className="text-[10px] font-bold text-gray-600 uppercase mb-4 tracking-tighter flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            Composite
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-[10px] text-gray-400 uppercase font-mono">Chroma Key</label>
              <button 
                onClick={() => onUpdateProperties({ isChromaKeyEnabled: !selectedClip.properties.isChromaKeyEnabled })}
                className={`p-1 rounded transition-colors ${selectedClip.properties.isChromaKeyEnabled ? 'bg-green-500 text-black' : 'bg-gray-800 text-gray-500'}`}
              >
                {selectedClip.properties.isChromaKeyEnabled ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
            </div>
            {selectedClip.properties.isChromaKeyEnabled && (
              <div className="flex items-center justify-between">
                <label className="text-[10px] text-gray-400 uppercase font-mono pl-4">Key Color</label>
                <input 
                  type="color" 
                  className="w-6 h-6 rounded bg-transparent border-none cursor-pointer" 
                  value={selectedClip.properties.chromaKeyColor || '#00ff00'}
                  onChange={(e) => onUpdateProperties({ chromaKeyColor: e.target.value })}
                 />
              </div>
            )}
            <div className="flex items-center justify-between">
              <label className="text-[10px] text-gray-400 uppercase font-mono">Remove Background</label>
              <button 
                onClick={() => onUpdateProperties({ isBackgroundRemoved: !selectedClip.properties.isBackgroundRemoved })}
                className={`px-2 py-1 text-[8px] font-bold rounded flex items-center gap-1 transition-all ${selectedClip.properties.isBackgroundRemoved ? 'bg-purple-500 text-white' : 'bg-gray-800 text-gray-500 hover:text-gray-300'}`}
              >
                <Cpu size={10} />
                {selectedClip.properties.isBackgroundRemoved ? 'ENABLED' : 'AI REMOVE'}
              </button>
            </div>
          </div>
        </section>

        {/* Color Grading Segment */}
        <section className="pt-6 border-t border-gray-800">
           <h3 className="text-[10px] font-bold text-gray-600 uppercase mb-4 tracking-tighter flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
            Filters & Style
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {['none', 'grayscale', 'sepia', 'blur', 'brightness', 'invert'].map((f) => (
              <button
                key={f}
                onClick={() => onUpdateProperties({ filter: f as any })}
                className={`py-1 text-[8px] font-bold uppercase rounded border transition-all ${selectedClip.properties.filter === f ? 'border-orange-500 text-orange-500 bg-orange-500/10' : 'border-gray-800 text-gray-600 hover:border-gray-700'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </section>

        {/* AI Features Segment */}
        <section className="pt-6 border-t border-gray-800">
           <h3 className="text-[10px] font-bold text-gray-600 uppercase mb-4 tracking-tighter flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
            AI Smart Actions
          </h3>
          <div className="space-y-2">
            <button 
              onClick={onAiAction}
              className="w-full py-2 bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-blue-800/50 rounded flex items-center justify-center gap-2 hover:from-blue-800/60 hover:to-purple-800/60 transition-all group"
            >
              <span className="text-[10px] font-bold text-blue-200 uppercase tracking-widest group-hover:scale-105 transition-transform">Auto-Captions</span>
            </button>
            <button 
              onClick={onAiAction}
              className="w-full py-2 bg-gradient-to-r from-orange-900/20 to-gray-800/40 border border-gray-700/50 rounded flex items-center justify-center gap-2 hover:bg-gray-800 transition-all group"
            >
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest group-hover:scale-105 transition-transform">Enhance Color</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [project, setProject] = useState<Project>(INITIAL_PROJECT);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedClipId, setSelectedClipId] = useState<string | null>(null);
  const [assets] = useState<MediaAsset[]>(DEFAULT_ASSETS);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  
  const timerRef = useRef<number | null>(null);

  // Auth Listener
  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
  }, []);

  const handleSave = async () => {
    if (!user) {
      signInWithGoogle();
      return;
    }
    setIsSaving(true);
    try {
      await firebaseService.saveProject(project);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleExport = () => {
    setIsExporting(true);
    setExportProgress(0);
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsExporting(false), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  // Playback Loop
  useEffect(() => {
    if (isPlaying) {
      const step = () => {
        setCurrentTime(prev => {
          const next = prev + (1 / project.fps);
          if (next >= project.duration) {
            setIsPlaying(false);
            return 0;
          }
          return next;
        });
        timerRef.current = requestAnimationFrame(step);
      };
      timerRef.current = requestAnimationFrame(step);
    } else if (timerRef.current) {
      cancelAnimationFrame(timerRef.current);
    }
    return () => {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
    };
  }, [isPlaying, project.fps, project.duration]);

  const selectedClip = React.useMemo(() => {
    for (const track of project.tracks) {
      const clip = track.clips.find(c => c.id === selectedClipId);
      if (clip) return clip;
    }
    return null;
  }, [project.tracks, selectedClipId]);

  const handleAddClip = useCallback((asset: MediaAsset) => {
    const newClip: VideoClip = {
      id: Math.random().toString(36).substr(2, 9),
      assetId: asset.id,
      name: asset.name,
      type: asset.type,
      startTime: currentTime,
      duration: Math.min(10, asset.duration),
      sourceStart: 0,
      sourceDuration: Math.min(10, asset.duration),
      layer: asset.type === 'text' ? 10 : 1,
      properties: {
        volume: 1,
        opacity: 1,
        position: { x: 0, y: 0 },
        scale: 1,
        rotation: 0,
        speed: 1,
        filter: 'none',
        text: asset.type === 'text' ? 'Double Click to Edit' : undefined,
        fontSize: asset.type === 'text' ? 48 : undefined,
        color: asset.type === 'text' ? '#ffffff' : undefined
      }
    };

    setProject(prev => {
      const newTracks = prev.tracks.map(t => {
        // Simple logic: text assets go to text track if it exists, otherwise to first video track
        const isTextTrack = t.id === 't1' || t.name.toLowerCase().includes('text');
        if (asset.type === 'text' && isTextTrack) {
          return { ...t, clips: [...t.clips, newClip] };
        }
        if (asset.type !== 'text' && t.type === 'video' && t.id === 'v1') {
          return { ...t, clips: [...t.clips, newClip] };
        }
        return t;
      });
      return { ...prev, tracks: newTracks };
    });
    
    setSelectedClipId(newClip.id);
  }, [currentTime]);

  const handleSplit = () => {
    if (!selectedClipId) return;
    
    setProject(prev => {
      const newTracks = prev.tracks.map(track => {
        const clipIndex = track.clips.findIndex(c => c.id === selectedClipId);
        if (clipIndex === -1) return track;

        const clip = track.clips[clipIndex];
        const splitPoint = currentTime - clip.startTime;

        if (splitPoint <= 0 || splitPoint >= clip.duration) return track;

        const leftClip = { ...clip, duration: splitPoint, sourceDuration: splitPoint };
        const rightClip: VideoClip = {
          ...clip,
          id: Math.random().toString(36).substr(2, 9),
          startTime: currentTime,
          duration: clip.duration - splitPoint,
          sourceStart: clip.sourceStart + splitPoint,
          sourceDuration: clip.duration - splitPoint
        };

        const newClips = [...track.clips];
        newClips.splice(clipIndex, 1, leftClip, rightClip);
        return { ...track, clips: newClips };
      });
      return { ...prev, tracks: newTracks };
    });
  };

  const handleDelete = () => {
    if (!selectedClipId) return;
    setProject(prev => ({
      ...prev,
      tracks: prev.tracks.map(t => ({
        ...t,
        clips: t.clips.filter(c => c.id !== selectedClipId)
      }))
    }));
    setSelectedClipId(null);
  };

  const handleUpdateProperties = useCallback((props: Partial<VideoClip['properties']>) => {
    if (!selectedClipId) return;
    setProject(prev => ({
      ...prev,
      tracks: prev.tracks.map(track => ({
        ...track,
        clips: track.clips.map(clip => {
          if (clip.id === selectedClipId) {
            return {
              ...clip,
              properties: { ...clip.properties, ...props }
            };
          }
          return clip;
        })
      }))
    }));
  }, [selectedClipId]);

  const handleAiAction = async () => {
    if (!selectedClip) return;
    setIsAiLoading(true);
    
    // Simulate Gemini analysis
    setTimeout(() => {
      setIsAiLoading(false);
      const mockAnalysis = {
        description: "Cinematic Scene: " + selectedClip.name,
        mood: "Dramatic & Warm",
        caption: "Witness the beauty of nature."
      };
      
      setProject(prev => {
        const newTracks = prev.tracks.map(t => ({
          ...t,
          clips: t.clips.map(c => {
            if (c.id === selectedClipId) {
              return {
                ...c,
                name: mockAnalysis.description,
                properties: { 
                  ...c.properties, 
                  text: mockAnalysis.caption,
                  color: '#FFA500' 
                }
              };
            }
            return c;
          })
        }));
        return { ...prev, tracks: newTracks };
      });

      alert(`GEMINI AI RESULTS:\n\nAnalyzed: ${mockAnalysis.description}\nMood Detected: ${mockAnalysis.mood}\nAI generated this caption: "${mockAnalysis.caption}"`);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#050505] text-white font-sans overflow-hidden selection:bg-orange-500 selection:text-black">
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-orange-950/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-blue-950/10 blur-[120px] rounded-full" />
      </div>
      {/* Top Bar Navigation */}
      <header className="h-12 border-bottom border-[#333] bg-[#1A1A1A] flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center rotate-3 shadow-lg shadow-orange-500/20">
              <Play size={18} fill="black" className="ml-0.5" />
            </div>
            <h1 className="text-sm font-black tracking-tighter uppercase italic">Vivid<span className="text-orange-500">Edit</span></h1>
          </div>
          <nav className="flex items-center gap-4 text-xs font-medium text-gray-500">
            <button className="hover:text-white transition-colors">File</button>
            <button className="hover:text-white transition-colors text-white">Edit</button>
            <button onClick={handleAiAction} className="hover:text-white transition-colors font-bold text-orange-500">AI Lab</button>
            <button className="hover:text-white transition-colors">Export</button>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert('Project link copied to clipboard!');
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700 transition-all text-[10px] font-bold uppercase tracking-widest"
          >
            <Share2 size={14} />
            Share Link
          </button>
          
          <div className="w-[1px] h-6 bg-[#333] mx-1" />

          <button 
            onClick={handleSave}
            disabled={isSaving}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all text-[10px] font-bold uppercase tracking-widest ${isSaving ? 'border-orange-500/50 text-orange-500 animate-pulse' : 'border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'}`}
          >
            <Cloud size={14} className={isSaving ? 'animate-bounce' : ''} />
            {isSaving ? 'Saving...' : 'Cloud Save'}
          </button>
          
          <div className="w-[1px] h-6 bg-[#333] mx-1" />

          {user ? (
            <div className="flex items-center gap-3 group">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-gray-200">{user.displayName || 'Creator'}</span>
                <button onClick={() => auth.signOut()} className="text-[8px] text-gray-500 hover:text-red-400 uppercase tracking-widest font-mono">Sign Out</button>
              </div>
              <img src={user.photoURL || ''} alt="avatar" className="w-8 h-8 rounded-full border border-orange-500/50" />
            </div>
          ) : (
            <button 
              onClick={signInWithGoogle}
              className="px-4 py-1.5 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded hover:bg-gray-200 transition-all flex items-center gap-2"
            >
              <UserIcon size={14} />
              Sign In
            </button>
          ) }

          <div className="w-[1px] h-6 bg-[#333] mx-1" />

          <div className="flex items-center gap-2 group cursor-pointer px-3 py-1 bg-gray-900 rounded-full border border-gray-800">
            <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-orange-500 animate-pulse' : 'bg-gray-700'}`} />
            <span className="text-[10px] font-mono text-gray-400 group-hover:text-white transition-colors">{isPlaying ? 'Preview Rendering' : 'Idle'}</span>
          </div>
          <button 
            onClick={handleExport}
            className="px-4 py-1.5 bg-orange-500 text-black text-[10px] font-black uppercase tracking-widest rounded hover:bg-orange-600 transition-all shadow-lg active:scale-95 flex items-center gap-2"
          >
            <Download size={14} strokeWidth={3} />
            Export High-Res
          </button>
        </div>
      </header>

      {/* Export Modal */}
      <AnimatePresence>
        {isExporting && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-[#1A1A1A] border border-[#333] rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-orange-500/20 animate-bounce">
                  <Download size={32} strokeWidth={3} className="text-black" />
                </div>
                <h2 className="text-xl font-black uppercase tracking-tighter mb-2 italic">Rendering <span className="text-orange-500">Master</span></h2>
                <p className="text-xs text-gray-400 font-mono mb-8 uppercase tracking-widest">Compiling high-bitrate assets with Gemini AI enhancements</p>
                
                <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden mb-4 border border-gray-800">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${exportProgress}%` }}
                    className="h-full bg-gradient-to-r from-orange-500 to-orange-400"
                  />
                </div>
                
                <div className="flex justify-between w-full mb-8">
                  <span className="text-[10px] font-mono text-gray-500">{exportProgress}% Complete</span>
                  <span className="text-[10px] font-mono text-orange-500 animate-pulse">Encoding H.265</span>
                </div>
                
                <button 
                  onClick={() => setIsExporting(false)}
                  className="px-6 py-2 bg-gray-800 text-gray-400 text-[10px] font-bold uppercase tracking-widest rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Cancel Export
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Toolbar */}
        <aside className="w-14 bg-[#111] border-r border-[#333] flex flex-col items-center py-4 gap-6">
          <button className="p-2.5 bg-gray-800 rounded-xl text-orange-500 shadow-md">
            <Video size={20} />
          </button>
          <button className="p-2.5 hover:bg-gray-800 rounded-xl text-gray-600 hover:text-gray-200 transition-all">
            <Type size={20} />
          </button>
          <button className="p-2.5 hover:bg-gray-800 rounded-xl text-gray-600 hover:text-gray-200 transition-all">
            <Music size={20} />
          </button>
          <button className="p-2.5 hover:bg-gray-800 rounded-xl text-gray-600 hover:text-gray-200 transition-all">
            <Layers size={20} />
          </button>
          <div className="flex-1" />
          <button className="p-2.5 hover:bg-gray-800 rounded-xl text-gray-600 hover:text-gray-200 transition-all">
            <Settings size={20} />
          </button>
        </aside>

        {/* Editor Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 flex overflow-hidden">
            {/* Asset Panel */}
            <div className="w-[280px]">
              <AssetLibrary assets={assets} onAddClip={handleAddClip} project={project} />
            </div>
            
            {/* Main Preview Container */}
            <PreviewPlayer project={project} currentTime={currentTime} />
            
            {/* Right Inspector */}
            <div className="relative">
              <Inspector 
                selectedClip={selectedClip} 
                onAiAction={handleAiAction} 
                onUpdateProperties={handleUpdateProperties}
              />
              {isAiLoading && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-orange-500">Gemini Analyzing...</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Timeline View */}
          <Timeline 
            project={project} 
            currentTime={currentTime} 
            onTimeUpdate={setCurrentTime}
            selectedClipId={selectedClipId}
            onSelectClip={setSelectedClipId}
            isPlaying={isPlaying}
            onTogglePlayback={() => setIsPlaying(!isPlaying)}
            onSplit={handleSplit}
            onDelete={handleDelete}
          />
        </div>
      </main>

      {/* Status Bar */}
      <footer className="h-6 bg-[#1A1A1A] border-t border-[#333] flex items-center justify-between px-4 text-[9px] font-mono text-gray-600 uppercase tracking-widest">
        <div className="flex items-center gap-4">
          <span>Project: {project.name}</span>
          <span className="text-gray-800">|</span>
          <span>RAM: {isPlaying ? '2.4GB' : '1.2GB'} / 8.0GB</span>
        </div>
        <div className="flex items-center gap-4">
          <span>{project.fps} FPS</span>
          <span className="text-green-900 font-bold">Stable</span>
        </div>
      </footer>
    </div>
  );
}
