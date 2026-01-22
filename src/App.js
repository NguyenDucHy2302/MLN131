import React, { useState, useRef, useEffect } from 'react';
import { Check, X, AlertCircle } from 'lucide-react';

const GAME_CONFIG = {
  hiddenQuestion: "Mục tiêu cốt lõi của dịch vụ công là gì?",
  hiddenColumnIndex: 5,
  
words: [
  {
    id: 1,
    word: "CHINHPHU",
    clue: "_____ số là mô hình quản trị hiện đại, lấy công dân làm trung tâm",
    answerChar: "P"
  },
  {
    id: 2,
    word: "SOHOA",
    clue: " _____ là bước chuyển hồ sơ giấy sang dạng số",
    answerChar: "H"
  },
  {
    id: 3,
    word: "DULIEU",
    clue: "Liên thông _____ giúp tránh nộp lại thông tin đã có",
    answerChar: "U"
  },
  {
    id: 4,
    word: "HANHCHINH",
    clue: "Thủ tục _____ công truyền thống còn nhiều hạn chế",
    answerChar: "C"
  },
  {
    id: 5,
    word: "PHUCVU",
    clue: "Mục tiêu cốt lõi của dịch vụ công là _____ người dân",
    answerChar: "V"
  },
  {
    id: 6,
    word: "NGUOIDAN",
    clue: "Dịch vụ công lấy _____ làm trung tâm phục vụ",
    answerChar: "U"
  },
  {
    id: 7,
    word: "NHANLUC",
    clue: "Yếu tố ___ quyết định thành công chuyển đổi số",
    answerChar: "N"
  },
  {
    id: 8,
    word: "CHINHSACH",
    clue: "Chuyển đổi số cần gắn với cải cách _____",
    answerChar: "H"
  },
  {
    id: 9,
    word: "DATAHOA",
    clue: "Quá trình chuyển đổi thông tin từ dạng vật lý sang định dạng kỹ thuật số",
    answerChar: "A"
  },
  {
    id: 10,
    word: "NGUOIDUNG",
    clue: "Chính phủ số đặt _____ làm trung tâm",
    answerChar: "N"
  },
  {
    id: 11,
    word: "DICHVU",
    clue: "_____ công là trách nhiệm Nhà nước cung cấp cho xã hội",
    answerChar: "D"
  },
  {
    id: 12,
    word: "APDUNG",
    clue: "_____ công nghệ số vào dịch vụ công tạo ra Chính phủ số, nâng cao hiệu quả",
    answerChar: "A"
  },
  {
    id: 13,
    word: "NHANDAN",
    clue: "Đối tượng trung tâm mà dịch vụ công hướng tới",
    answerChar: "N"
  }
]

};

const CrosswordGame = () => {
  const [userAnswers, setUserAnswers] = useState({});
  const [selectedCell, setSelectedCell] = useState(null);
  const [wordChecks, setWordChecks] = useState({});
  const [showVictory, setShowVictory] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showReveal, setShowReveal] = useState(false);
  const inputRefs = useRef({});

  // Focus vào ô được chọn
  useEffect(() => {
    if (selectedCell) {
      const key = `${selectedCell.wordId}-${selectedCell.index}`;
      if (inputRefs.current[key]) {
        inputRefs.current[key].focus();
      }
    }
  }, [selectedCell]);

  const handleCellClick = (wordId, index) => {
    setSelectedCell({ wordId, index });
  };

  const handleInput = (wordId, index, value) => {
    const upperValue = value.toUpperCase().replace(/[^A-Z]/g, '');
    
    if (upperValue.length <= 1) {
      setUserAnswers(prev => ({
        ...prev,
        [`${wordId}-${index}`]: upperValue
      }));

      // Tự động chuyển sang ô tiếp theo
      if (upperValue.length === 1) {
        const wordData = GAME_CONFIG.words.find(w => w.id === wordId);
        if (wordData && index < wordData.word.length - 1) {
          setSelectedCell({ wordId, index: index + 1 });
        }
      }
    }
  };

  const handleKeyDown = (wordId, index, e) => {
    const wordData = GAME_CONFIG.words.find(w => w.id === wordId);
    if (!wordData) return;

    // Backspace - xóa và quay lại ô trước
    if (e.key === 'Backspace') {
      e.preventDefault();
      const currentValue = userAnswers[`${wordId}-${index}`];
      
      if (currentValue) {
        // Nếu ô hiện tại có chữ, xóa chữ đó
        setUserAnswers(prev => {
          const newAnswers = { ...prev };
          delete newAnswers[`${wordId}-${index}`];
          return newAnswers;
        });
      } else if (index > 0) {
        // Nếu ô hiện tại trống, quay lại ô trước và xóa
        setUserAnswers(prev => {
          const newAnswers = { ...prev };
          delete newAnswers[`${wordId}-${index - 1}`];
          return newAnswers;
        });
        setSelectedCell({ wordId, index: index - 1 });
      }
    }
    
    // Mũi tên trái
    else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      setSelectedCell({ wordId, index: index - 1 });
    }
    
    // Mũi tên phải
    else if (e.key === 'ArrowRight' && index < wordData.word.length - 1) {
      e.preventDefault();
      setSelectedCell({ wordId, index: index + 1 });
    }
    
    // Mũi tên lên
    else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const currentWordIndex = GAME_CONFIG.words.findIndex(w => w.id === wordId);
      if (currentWordIndex > 0) {
        const prevWord = GAME_CONFIG.words[currentWordIndex - 1];
        const newIndex = Math.min(index, prevWord.word.length - 1);
        setSelectedCell({ wordId: prevWord.id, index: newIndex });
      }
    }
    
    // Mũi tên xuống
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const currentWordIndex = GAME_CONFIG.words.findIndex(w => w.id === wordId);
      if (currentWordIndex < GAME_CONFIG.words.length - 1) {
        const nextWord = GAME_CONFIG.words[currentWordIndex + 1];
        const newIndex = Math.min(index, nextWord.word.length - 1);
        setSelectedCell({ wordId: nextWord.id, index: newIndex });
      }
    }
    
    // Enter - kiểm tra từ
    else if (e.key === 'Enter') {
      e.preventDefault();
      checkWord(wordId);
    }
  };

  const checkWord = (wordId) => {
    const wordData = GAME_CONFIG.words.find(w => w.id === wordId);
    if (!wordData) return;

    const { word } = wordData;
    let isCorrect = true;
    
    for (let i = 0; i < word.length; i++) {
      const userAnswer = userAnswers[`${wordId}-${i}`];
      if (userAnswer !== word[i]) {
        isCorrect = false;
        break;
      }
    }
    
    if (isCorrect) {
      setWordChecks(prev => ({
        ...prev,
        [wordId]: true
      }));

      const newChecks = { ...wordChecks, [wordId]: true };
      const allCorrect = GAME_CONFIG.words.every(w => newChecks[w.id] === true);
      if (allCorrect) {
        setTimeout(() => setShowVictory(true), 500);
      }
    } else {
      const newAnswers = { ...userAnswers };
      for (let i = 0; i < word.length; i++) {
        delete newAnswers[`${wordId}-${i}`];
      }
      setUserAnswers(newAnswers);
      
      setShowError(true);
      setTimeout(() => setShowError(false), 2000);
      
      // Focus vào ô đầu tiên sau khi xóa
      setSelectedCell({ wordId, index: 0 });
    }
  };

  // Check whether all words are marked correct
  const allCorrect = () => GAME_CONFIG.words.every(w => wordChecks[w.id] === true);

  const handleReveal = () => {
    // Trigger reveal animation: hide non-yellow cells and show combined yellow row
    setShowReveal(true);
    // close victory modal if open
    setShowVictory(false);
  };

 const getHiddenMessage = () => {
  let message = '';
  GAME_CONFIG.words.forEach((wordData) => {
    const { word, id, answerChar } = wordData;
    const hiddenIndex = answerChar ? word.indexOf(answerChar) : -1;

    if (hiddenIndex >= 0 && hiddenIndex < word.length) {
      const key = `${id}-${hiddenIndex}`;
      message += userAnswers[key] || '_';
    }
  });

  return message;
};


  const getCellStyle = (wordId, index) => {
  const isSelected =
    selectedCell?.wordId === wordId &&
    selectedCell?.index === index;

  const wordCheck = wordChecks[wordId];

  let baseClass = 'bg-white border-gray-300';

  if (wordCheck === true) {
    baseClass = 'bg-green-100 border-green-400';
  }

  return `${baseClass} ${
    isSelected ? 'ring-2 ring-blue-500' : ''
  } cursor-pointer hover:bg-blue-50 transition`;
};




  

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-indigo-900 mb-2">Ô Chữ Chuyển Đổi Số</h1>
        </div>

        <div className="mb-6 bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="text-indigo-600" />
            <h3 className="font-bold text-gray-800 text-lg">Hướng dẫn chơi:</h3>
          </div>
          <ul className="text-sm text-gray-600 space-y-1.5">
            <li>• <span className="font-semibold">Enter</span> để kiểm tra từ đang điền</li>
            <li>• <span className="font-semibold">Cột màu vàng</span> chứa câu trả lời ẩn</li>
          </ul>
        </div>

        {showError && (
          <div className="fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-bounce z-50">
            <X size={20} />
            <span className="font-semibold">Sai rồi! Hãy thử lại!</span>
          </div>
        )}

        {showVictory && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold text-green-600 mb-4">Chúc mừng!</h2>
              <p className="text-gray-700 mb-2">Bạn đã hoàn thành ô chữ!</p>
              <p className="text-sm text-gray-600 mb-2">{GAME_CONFIG.hiddenQuestion}</p>
              <p className="text-2xl font-bold text-indigo-600 mb-4">
                {getHiddenMessage()}
              </p>
              <button
                onClick={() => setShowVictory(false)}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
              >
                Đóng
              </button>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <div className="text-sm text-gray-600">
              Hoàn thành: {Object.values(wordChecks).filter(v => v).length}/{GAME_CONFIG.words.length}
            </div>
          </div>

          <div className="mb-6 p-4 bg-yellow-50 border-2 border-yellow-400 rounded-lg">
            <div className="text-sm text-yellow-900 font-semibold mb-1">
              🔐 {GAME_CONFIG.hiddenQuestion}
            </div>
            <div className="text-2xl font-mono font-bold text-yellow-700 tracking-wider">
              {getHiddenMessage()}
            </div>
          </div>

          {/* Reveal button visible when all correct and reveal not yet triggered */}
          {allCorrect() && !showReveal && (
            <div className="mb-4">
              <button
                onClick={handleReveal}
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition"
              >
                Hiện đáp án ẩn
              </button>
            </div>
          )}

          {/* Animated combined yellow row when reveal active */}
          {showReveal && (
            <div className="mb-6 flex items-center justify-center">
              <div className="flex gap-2 transition-all duration-700 transform translate-y-0 opacity-100">
                {GAME_CONFIG.words.map((w) => {
                  const hiddenIndex = w.answerChar ? w.word.indexOf(w.answerChar) : -1;
                  const letter = hiddenIndex >= 0 ? w.word[hiddenIndex] : '';
                  return (
                    <div key={w.id} className="w-12 h-12 bg-yellow-100 border-2 border-yellow-400 rounded-md flex items-center justify-center font-extrabold text-indigo-900 text-lg transform transition-all duration-500 hover:scale-105">
                      {letter}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

         <div className="space-y-2">
  {GAME_CONFIG.words.map((wordData, index) => {
    const { id, word, clue, answerChar } = wordData;
    const isChecked = wordChecks[id] !== undefined;
  const hiddenIndex = answerChar ? word.indexOf(answerChar) : -1;

              return (
                <div key={id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-7 h-7 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {id}
                  </div>

                  <div className="flex items-center gap-1">
                   {Array.from({ length: word.length }).map((_, i) => {
  const isHiddenCell = i === hiddenIndex;

    return (
    <div
      key={i}
      onClick={() => handleCellClick(id, i)}
      className={`w-10 h-10 border-2 flex items-center justify-center text-lg
        ${isHiddenCell ? 'bg-yellow-100 border-yellow-400' : ''}
        ${getCellStyle(id, i)}
        ${showReveal && !isHiddenCell ? 'opacity-0 scale-75 pointer-events-none transform transition-all duration-500' : ''}
      `}
    >
      <input
        ref={el => inputRefs.current[`${id}-${i}`] = el}
        type="text"
        maxLength={1}
        value={userAnswers[`${id}-${i}`] || ''}
        onChange={(e) => handleInput(id, i, e.target.value)}
        onKeyDown={(e) => handleKeyDown(id, i, e)}
        className={`w-full h-full text-center bg-transparent outline-none uppercase ${isHiddenCell ? 'font-extrabold text-indigo-900' : ''}`}
        disabled={isChecked}
      />
    </div>
  );
})}

                  </div>

                  <div className="flex-1 text-sm text-gray-700 ml-2">
                    {clue}
                  </div>

                  <button
                    onClick={() => checkWord(id)}
                    disabled={isChecked}
                    className={`flex-shrink-0 px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 text-sm ${
                      isChecked
                        ? 'bg-green-500 text-white cursor-not-allowed'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {isChecked ? (
                      <>
                        <Check size={16} />
                        Đúng
                      </>
                    ) : (
                      'Kiểm tra'
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-4 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-yellow-100 border-2 border-yellow-400"></div>
                <span>Cột ẩn</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 border-2 border-green-400"></div>
                <span>Đúng</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrosswordGame;
