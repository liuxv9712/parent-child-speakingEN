import { Dialogue } from '../data/dialogues';

interface DialogueBubbleProps {
  dialogue: Dialogue;
}

export function DialogueBubble({ dialogue }: DialogueBubbleProps) {
  const isParent = dialogue.speaker === 'parent';
  
  return (
    <div className={`flex mb-4 ${isParent ? 'justify-start' : 'justify-end'}`}>
      <div 
        className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-4 py-3 shadow-md ${
          isParent 
            ? 'bg-gradient-to-r from-primary-400 to-primary-500 text-white rounded-bl-none'
            : 'bg-gradient-to-r from-secondary-400 to-secondary-500 text-white rounded-br-none'
        }`}
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">{isParent ? '👨👩' : '👶'}</span>
          <span className="font-bold text-sm opacity-90">
            {isParent ? 'Mom/Dad' : 'Child'}
          </span>
        </div>
        <p className="text-lg md:text-xl font-medium mb-1">{dialogue.english}</p>
        <p className="text-sm md:text-base opacity-90">{dialogue.chinese}</p>
      </div>
    </div>
  );
}

interface DialogueSectionProps {
  dialogues: Dialogue[];
}

export function DialogueSection({ dialogues }: DialogueSectionProps) {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-4 md:p-6 mb-6">
      <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
        <span className="text-3xl md:text-4xl">💬</span>
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">
          Parent-Child Dialogue
        </h2>
      </div>
      <div className="space-y-2">
        {dialogues.map((dialogue, index) => (
          <div 
            key={index}
            className="animate-float"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <DialogueBubble dialogue={dialogue} />
          </div>
        ))}
      </div>
    </div>
  );
}
