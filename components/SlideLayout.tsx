
import React from 'react';
import { SlideData, SlideType } from '../types';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { ArrowRight, BookOpen, Target, AlertTriangle, Quote, Calculator } from 'lucide-react';
import { ChiikawaCharacter } from './ChiikawaCharacters';

interface Props {
  data: SlideData;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { 
      staggerChildren: 0.12,
      delayChildren: 0.2,
      when: "beforeChildren"
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 12 }
  }
};

// Sticker Decorations
const Sticker = ({ type, delay = 0 }: { type: string, delay?: number }) => {
  const content = type === 'flower' ? '🌸' : type === 'star' ? '⭐' : type === 'heart' ? '💖' : '🎵';
  return (
    <motion.div
      initial={{ scale: 0, rotate: -45 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 0.5 + delay, type: 'spring' }}
      className="absolute text-4xl select-none z-0"
      style={{
        top: type === 'flower' ? -10 : 'auto',
        bottom: type === 'heart' ? -10 : 'auto',
        left: type === 'star' ? -20 : 'auto',
        right: type === 'note' ? -10 : 'auto'
      }}
    >
      {content}
    </motion.div>
  );
};

export const SlideLayout: React.FC<Props> = ({ data }) => {
  const textColor = 'text-slate-700';
  const highlightColor = data.theme === 'pink' ? 'bg-pink-100' : data.theme === 'blue' ? 'bg-blue-100' : 'bg-yellow-100';
  const accentBorder = data.theme === 'pink' ? 'border-pink-300' : data.theme === 'blue' ? 'border-blue-300' : 'border-yellow-300';
  const iconColor = data.theme === 'pink' ? 'text-pink-500' : data.theme === 'blue' ? 'text-blue-500' : 'text-yellow-600';

  const Header = () => (
    <div className="mb-6 border-b-2 border-dashed border-slate-300 pb-4 relative">
      <motion.h1 variants={itemVariants} className={`text-4xl font-bold ${textColor} mb-2 leading-tight`}>
        {data.title}
      </motion.h1>
      {data.subtitle && (
        <motion.h2 variants={itemVariants} className="text-xl text-slate-500 font-medium">
          {data.subtitle}
        </motion.h2>
      )}
      <Sticker type="flower" delay={0.2} />
    </div>
  );

  const renderContent = () => {
    switch (data.type) {
      case SlideType.TITLE:
        return (
          <motion.div 
            className="flex flex-col items-center justify-center h-full text-center space-y-8 relative"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              variants={itemVariants}
              className={`p-10 rounded-[3rem] ${highlightColor} shadow-xl border-4 ${accentBorder} relative overflow-visible`}
            >
              <h1 className={`text-5xl font-bold ${textColor} mb-6 leading-tight`}>{data.title}</h1>
              <div className="w-24 h-2 bg-slate-300 rounded-full mx-auto mb-6" />
              <h2 className="text-2xl text-slate-600 font-medium">{data.subtitle}</h2>
              <Sticker type="star" />
              <Sticker type="note" />
            </motion.div>
            
            <motion.div className="space-y-3 bg-white/60 p-6 rounded-2xl backdrop-blur-sm border border-white/50" variants={itemVariants}>
              {data.content?.map((line, idx) => (
                <motion.p key={idx} variants={itemVariants} className="text-lg text-slate-600 font-bold">
                  {line}
                </motion.p>
              ))}
            </motion.div>
          </motion.div>
        );

      case SlideType.SECTION_HEADER:
        return (
          <motion.div 
            className="flex flex-col items-center justify-center h-full text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
             <motion.div 
              variants={itemVariants}
              className={`p-12 rounded-full ${highlightColor} border-8 border-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] aspect-square flex flex-col items-center justify-center max-w-2xl relative`}
            >
              <h1 className={`text-5xl font-bold ${textColor} mb-4`}>{data.title}</h1>
              <div className="text-2xl text-slate-500 font-bold">{data.subtitle}</div>
              <Sticker type="heart" />
            </motion.div>
          </motion.div>
        );

      case SlideType.QUOTE:
        return (
          <motion.div 
            className="h-full flex flex-col justify-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
             <Header />
             <motion.div variants={itemVariants} className="relative p-10 bg-white/60 rounded-3xl border-l-8 border-yellow-300">
                <Quote className="absolute top-4 left-4 text-yellow-300 w-12 h-12 opacity-50" />
                <p className="text-3xl text-slate-700 font-bold italic leading-relaxed pl-8">
                  {data.content?.[0]}
                </p>
                <p className="mt-6 text-right text-slate-500 font-medium">— {data.content?.[1]}</p>
             </motion.div>
          </motion.div>
        );

      case SlideType.EQUATION:
        return (
          <motion.div 
             className="h-full flex flex-col"
             variants={containerVariants}
             initial="hidden"
             animate="visible"
          >
            <Header />
            <motion.div variants={itemVariants} className="flex-1 flex flex-col items-center justify-center bg-white/50 rounded-3xl p-8 border-2 border-dashed border-slate-300">
                <Calculator className={`w-16 h-16 ${iconColor} mb-6`} />
                <div className="bg-slate-800 text-white p-6 rounded-xl shadow-lg mb-8 font-mono text-xl md:text-2xl w-full text-center overflow-x-auto">
                  {data.content?.[0]}
                </div>
                <div className="w-full space-y-3 text-left">
                   {data.content?.slice(1).map((item, idx) => (
                      <motion.div key={idx} variants={itemVariants} className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm">
                         <div className={`w-2 h-2 rounded-full ${highlightColor.replace('bg-', 'bg-').replace('100', '400')}`}></div>
                         <span className="text-slate-700 font-medium">{item}</span>
                      </motion.div>
                   ))}
                </div>
            </motion.div>
          </motion.div>
        );

      case SlideType.CONTENT_LIST:
        return (
          <motion.div 
            className="h-full flex flex-col"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <Header />
            <motion.ul className="space-y-4 flex-1 overflow-y-auto pr-4">
              {data.content?.map((item, idx) => (
                <motion.li 
                  key={idx} 
                  variants={itemVariants}
                  className={`flex items-start p-4 rounded-2xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 group`}
                >
                  <span className={`mr-4 p-2 rounded-full ${highlightColor} group-hover:scale-110 transition-transform`}>
                    <ArrowRight className={`w-5 h-5 ${iconColor}`} />
                  </span>
                  <span className="text-xl text-slate-700 leading-relaxed font-medium">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        );

      case SlideType.TWO_COLUMN:
        return (
          <motion.div 
            className="h-full flex flex-col"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <Header />
            <div className="grid grid-cols-2 gap-8 flex-1">
              {/* Left Column */}
              <motion.div 
                variants={itemVariants}
                className="bg-white/50 rounded-3xl p-6 border-2 border-pink-200 shadow-sm relative overflow-hidden"
              >
                 <div className="flex items-center gap-2 mb-4 text-pink-500 font-bold text-lg uppercase tracking-wider border-b border-pink-100 pb-2">
                    <AlertTriangle size={20} />
                    <span>Hypothesis A / Risk</span>
                 </div>
                <div className="space-y-4">
                  {data.content?.map((item, idx) => (
                    <motion.div key={idx} variants={itemVariants} className="bg-white p-4 rounded-xl shadow-sm text-slate-700 font-medium">
                      {item}
                    </motion.div>
                  ))}
                </div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-pink-100 rounded-full blur-2xl opacity-50 pointer-events-none"></div>
              </motion.div>

              {/* Right Column */}
              <motion.div 
                 variants={itemVariants}
                 className="bg-white/50 rounded-3xl p-6 border-2 border-blue-200 shadow-sm relative overflow-hidden"
              >
                <div className="flex items-center gap-2 mb-4 text-blue-500 font-bold text-lg uppercase tracking-wider border-b border-blue-100 pb-2">
                    <Target size={20} />
                    <span>Hypothesis B / Solution</span>
                 </div>
                <div className="space-y-4">
                  {data.secondaryContent?.map((item, idx) => (
                    <motion.div key={idx} variants={itemVariants} className="bg-white p-4 rounded-xl shadow-sm text-slate-700 font-medium">
                      {item}
                    </motion.div>
                  ))}
                </div>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-100 rounded-full blur-2xl opacity-50 pointer-events-none"></div>
              </motion.div>
            </div>
          </motion.div>
        );

      case SlideType.CHART:
        return (
          <motion.div 
            className="h-full flex flex-col"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <Header />
            <motion.div 
              variants={itemVariants}
              className="flex-1 bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col items-center justify-center relative"
            >
              <h3 className="text-xl font-bold text-slate-500 mb-2">{data.subtitle}</h3>
              <ResponsiveContainer width="100%" height="70%">
                <BarChart data={data.chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{fill: '#64748b', fontSize: 14, fontWeight: 'bold'}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.5)'}}
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px'}}
                  />
                  <ReferenceLine y={0} stroke="#cbd5e1" strokeWidth={2} />
                  <Bar dataKey="value" radius={[8, 8, 8, 8]} barSize={80}>
                    {data.chartData?.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.type === 'positive' ? '#fba1b7' : '#93c5fd'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              {data.footer && (
                 <div className="mt-4 p-4 bg-yellow-50 rounded-xl border border-yellow-200 text-slate-600 font-bold w-full text-center">
                    {data.footer}
                 </div>
              )}
            </motion.div>
          </motion.div>
        );
        
      case SlideType.CONCLUSION:
        return (
          <motion.div 
            className="h-full flex flex-col"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <Header />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
               <div className="space-y-4 overflow-y-auto">
                  {data.content?.slice(0, 3).map((item, idx) => (
                    <motion.div 
                      key={idx} 
                      variants={itemVariants} 
                      className="bg-white p-5 rounded-2xl border-l-8 border-pink-400 shadow-sm"
                    >
                      <h3 className="font-bold text-pink-400 mb-1 text-sm uppercase tracking-wide">Key Finding {idx + 1}</h3>
                      <p className="text-slate-700 font-medium">{item}</p>
                    </motion.div>
                  ))}
               </div>
               <motion.div 
                  variants={itemVariants}
                  className="bg-yellow-50 rounded-3xl p-8 border-2 border-yellow-200 flex flex-col justify-center items-center text-center shadow-lg relative"
               >
                 <div className="w-20 h-20 bg-yellow-200 rounded-full flex items-center justify-center mb-6 text-yellow-600 shadow-inner">
                    <BookOpen size={40} />
                 </div>
                 <h3 className="text-2xl font-bold text-slate-800 mb-4">核心结论</h3>
                 <p className="text-lg text-slate-600 leading-relaxed font-semibold">
                   {data.content?.[3].replace("💡 建议: ", "")}
                 </p>
                 <Sticker type="star" />
               </motion.div>
            </div>
          </motion.div>
        );

      default:
        return <div>Unknown Slide Type</div>;
    }
  };

  return (
    <div className="relative z-10 w-full h-full p-12 flex flex-col">
      {renderContent()}
      
      {/* Animated Character */}
      {data.characterAction && data.theme && (
        <div className="absolute bottom-0 right-10 z-50">
           <ChiikawaCharacter theme={data.theme} action={data.characterAction} />
        </div>
      )}
    </div>
  );
};
