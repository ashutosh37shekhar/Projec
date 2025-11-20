import { useState } from 'react';
import { Heart, Flower2, Candy, Sparkles, ChevronRight } from 'lucide-react';

type Page = 'intro' | 'choice' | 'angry' | 'maybe' | 'gift' | 'heart' | 'memory' | 'forgiven';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('intro');

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-orange-50 relative overflow-hidden">
      <FloatingHearts />

      <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-screen">
        <div className="max-w-2xl w-full">
          {currentPage === 'intro' && <IntroPage onNext={() => setCurrentPage('choice')} />}
          {currentPage === 'choice' && (
            <ChoicePage
              onForgive={() => setCurrentPage('forgiven')}
              onAngry={() => setCurrentPage('angry')}
              onMaybe={() => setCurrentPage('maybe')}
            />
          )}
          {currentPage === 'angry' && <AngryPage onNext={() => setCurrentPage('choice')} />}
          {currentPage === 'maybe' && <MaybePage onNext={() => setCurrentPage('gift')} />}
          {currentPage === 'gift' && <GiftPage onNext={() => setCurrentPage('heart')} />}
          {currentPage === 'heart' && <HeartPage onNext={() => setCurrentPage('memory')} />}
          {currentPage === 'memory' && <MemoryPage onNext={() => setCurrentPage('forgiven')} />}
          {currentPage === 'forgiven' && <ForgivenPage onRestart={() => setCurrentPage('intro')} />}
        </div>
      </div>
    </div>
  );
}

function IntroPage({ onNext }: { onNext: () => void }) {
  return (
    <div className="w-full animate-fadeIn">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 space-y-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-pink-400 animate-bounce-slow">
          Mujhe Maaf Kar Do 💗😔
        </h1>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
          I am really sorry. I never meant to hurt you.
          <br />
          Please talk to me… I truly regret what I did.
        </p>

        <button
          onClick={onNext}
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-300 to-pink-400 text-white rounded-full hover:scale-105 transition-transform duration-300 shadow-lg"
        >
          Let me explain <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function ChoicePage({
  onForgive,
  onAngry,
  onMaybe,
}: {
  onForgive: () => void;
  onAngry: () => void;
  onMaybe: () => void;
}) {
  return (
    <div className="w-full animate-fadeIn">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 space-y-8 text-center">
        <h2 className="text-3xl font-bold text-pink-400">What do you say?</h2>

        <p className="text-gray-700">
          I know you're hurt. Take your time and tell me how you feel.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onForgive}
            className="px-6 py-3 bg-gradient-to-r from-pink-300 to-pink-400 text-white rounded-full hover:scale-105 transition-transform duration-300 shadow-lg"
          >
            Forgive Me 💗
          </button>

          <button
            onClick={onAngry}
            className="px-6 py-3 bg-gradient-to-r from-purple-300 to-purple-400 text-white rounded-full hover:scale-105 transition-transform duration-300 shadow-lg"
          >
            Still Angry 😔
          </button>

          <button
            onClick={onMaybe}
            className="px-6 py-3 bg-gradient-to-r from-orange-300 to-orange-400 text-white rounded-full hover:scale-105 transition-transform duration-300 shadow-lg"
          >
            Maybe…
          </button>
        </div>
      </div>
    </div>
  );
}

function AngryPage({ onNext }: { onNext: () => void }) {
  return (
    <div className="w-full animate-fadeIn">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 space-y-8 text-center">
        <div className="text-9xl animate-pulse">😔</div>

        <h2 className="text-3xl font-bold text-gray-600">I understand…</h2>

        <p className="text-lg text-gray-700">
          You have every right to be angry. I hurt you and that's on me. But I'm here waiting for you, whenever you're ready.
        </p>

        <button
          onClick={onNext}
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-300 to-purple-400 text-white rounded-full hover:scale-105 transition-transform duration-300 shadow-lg"
        >
          I'll wait <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function MaybePage({ onNext }: { onNext: () => void }) {
  return (
    <div className="w-full animate-fadeIn">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 space-y-8 text-center">
        <h2 className="text-3xl font-bold text-pink-400">Maybe is enough for me 💗</h2>

        <div className="text-6xl animate-bounce-slow">💭</div>

        <p className="text-lg text-gray-700">
          Thank you for considering… that means the world to me. Can I show you something special?
        </p>

        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-gradient-to-r from-pink-400 to-purple-400 h-4 rounded-full transition-all duration-1000 ease-out"
            style={{ width: '20%' }}
          />
        </div>
        <p className="text-xs text-gray-500">Convincing You Progress</p>

        <button
          onClick={onNext}
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-300 to-orange-400 text-white rounded-full hover:scale-105 transition-transform duration-300 shadow-lg"
        >
          Show me <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function GiftPage({ onNext }: { onNext: () => void }) {
  const [selectedGift, setSelectedGift] = useState('');

  return (
    <div className="w-full animate-fadeIn">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 space-y-8 text-center">
        <h2 className="text-3xl font-bold text-pink-400">Pick a gift for you 🎁</h2>

        <p className="text-gray-700">Something small to remind you I care</p>

        <div className="flex justify-center gap-6">
          <button
            onClick={() => setSelectedGift('Flower')}
            className={`p-6 rounded-2xl transition-all duration-300 ${selectedGift === 'Flower'
                ? 'bg-pink-200 scale-110'
                : 'bg-pink-100 hover:scale-110'
              }`}
          >
            <Flower2 className="w-10 h-10 text-pink-500 mx-auto" />
          </button>

          <button
            onClick={() => setSelectedGift('Chocolate')}
            className={`p-6 rounded-2xl transition-all duration-300 ${selectedGift === 'Chocolate'
                ? 'bg-purple-200 scale-110'
                : 'bg-purple-100 hover:scale-110'
              }`}
          >
            <Candy className="w-10 h-10 text-purple-500 mx-auto" />
          </button>

          <button
            onClick={() => setSelectedGift('Teddy')}
            className={`p-6 rounded-2xl transition-all duration-300 ${selectedGift === 'Teddy'
                ? 'bg-orange-200 scale-110'
                : 'bg-orange-100 hover:scale-110'
              }`}
          >
            <div className="text-4xl">🧸</div>
          </button>
        </div>

        {selectedGift && (
          <div className="p-6 bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl animate-fadeIn">
            <p className="text-pink-600 font-medium">This is for you… please smile 💗</p>
          </div>
        )}

        <button
          onClick={onNext}
          disabled={!selectedGift}
          className={`inline-flex items-center gap-2 px-8 py-4 rounded-full text-white transition-all duration-300 ${selectedGift
              ? 'bg-gradient-to-r from-orange-300 to-orange-400 hover:scale-105 shadow-lg'
              : 'bg-gray-300 cursor-not-allowed'
            }`}
        >
          Continue <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function HeartPage({ onNext }: { onNext: () => void }) {
  const [popped, setPopped] = useState(false);

  const handlePop = () => {
    setPopped(true);
    setTimeout(onNext, 2000);
  };

  return (
    <div className="w-full animate-fadeIn">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 space-y-8 text-center">
        <h2 className="text-3xl font-bold text-pink-400">One more thing…</h2>

        <p className="text-gray-700">Tap the heart below to continue</p>

        <button
          onClick={handlePop}
          disabled={popped}
          className="mx-auto block"
        >
          <Heart
            className={`w-24 h-24 text-pink-400 transition-all duration-500 fill-pink-400 ${popped ? 'scale-150 opacity-0' : 'hover:scale-110 cursor-pointer'
              }`}
          />
        </button>

        {popped && (
          <div className="p-6 bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl animate-fadeIn">
            <p className="text-pink-600 font-medium">
              Thank you for giving me a chance 💗
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function MemoryPage({ onNext }: { onNext: () => void }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="w-full animate-fadeIn">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 space-y-8 text-center">
        <h2 className="text-3xl font-bold text-pink-400">A Memory for You 💭</h2>

        <button
          onClick={() => setRevealed(true)}
          disabled={revealed}
          className={`w-full p-8 rounded-2xl transition-all duration-700 ${revealed
              ? 'bg-gradient-to-r from-pink-100 to-purple-100'
              : 'bg-gray-200 hover:bg-gray-300'
            }`}
        >
          <div
            className={`transition-all duration-700 ${revealed ? 'blur-0' : 'blur-md'
              }`}
          >
            {!revealed ? (
              <div className="flex items-center justify-center gap-2">
                <Sparkles className="w-6 h-6 text-gray-500" />
                <p className="text-gray-600 font-medium">
                  Tap to reveal a happy memory…
                </p>
              </div>
            ) : (
              <div className="space-y-3 animate-fadeIn">
                <Sparkles className="w-8 h-8 text-pink-500 mx-auto animate-pulse" />
                <p className="text-pink-600 leading-relaxed text-lg">
                  I still remember how much you laughed that day… and I want that smile back 💗
                </p>
                <p className="text-pink-500 text-sm">
                  Every moment with you matters to me.
                </p>
              </div>
            )}
          </div>
        </button>

        {revealed && (
          <button
            onClick={onNext}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-300 to-pink-400 text-white rounded-full hover:scale-105 transition-transform duration-300 shadow-lg"
          >
            I'm Ready <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}

function ForgivenPage({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="w-full animate-fadeIn">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 space-y-8 text-center">
        <div className="text-9xl animate-bounce-slow">💗✨</div>

        <h2 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          You Mean Everything to Me!
        </h2>

        <p className="text-lg text-gray-700">
          Thank you for listening. I promise to be better and never hurt you again. I always value your presence.
        </p>

        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-gradient-to-r from-pink-400 to-purple-400 h-4 rounded-full"
            style={{ width: '100%' }}
          />
        </div>
        <p className="text-xs text-gray-500">Convincing You Progress</p>

        <button
          onClick={onRestart}
          className="px-8 py-4 bg-gradient-to-r from-pink-300 to-purple-400 text-white rounded-full hover:scale-105 transition-transform duration-300 shadow-lg"
        >
          Start Again 💗
        </button>
      </div>
    </div>
  );
}

function FloatingHearts() {
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${10 + Math.random() * 10}s`,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-pink-300 opacity-30 animate-float"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            bottom: '-50px',
          }}
        >
          💗
        </div>
      ))}
    </div>
  );
}

export default App;
