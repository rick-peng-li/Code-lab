import React, { useRef, useState, useEffect } from 'react';
import beautify from 'js-beautify';

const CodeLab: React.FC = () => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [consoleOutput, setConsoleOutput] = useState<string>('');
  const [debugInfo, setDebugInfo] = useState<string>('');
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });

  const showToast = (message: string) => {
    setToast({ message, visible: true });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3000);
  };

  useEffect(() => {
    if (editorRef.current) {
      // Unformatted code to test the format function and run function
      const defaultCode = `function test() { console.log("Start testing..."); var x = 10; if (x > 5) { console.log("x is greater than 5"); } for(var i=0;i<3;i++) { console.log("Loop iteration: " + i); } console.log("End testing."); } test();`;
      
      editorRef.current.innerText = defaultCode;
    }
  }, []);

  const runCode = () => {
    setConsoleOutput('');
    setDebugInfo('');

    const code = editorRef.current?.innerText || '';
    if (!code.trim()) {
      setConsoleOutput('请先输入代码');
      return;
    }

    const logs: string[] = [];
    const customConsole = {
      log: (...args: any[]) => {
        logs.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' '));
      },
      error: (...args: any[]) => {
        logs.push('[Error] ' + args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
          ).join(' '));
      },
      warn: (...args: any[]) => {
        logs.push('[Warn] ' + args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
          ).join(' '));
      },
      info: (...args: any[]) => {
        logs.push('[Info] ' + args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
          ).join(' '));
      }
    };

    const startTime = performance.now();

    try {
      // Create a function from the code string
      // We wrap it in a way that 'console' refers to our customConsole
      const func = new Function('console', code);
      func(customConsole);
      
      setConsoleOutput(logs.join('\n'));
    } catch (error) {
      setConsoleOutput('运行错误');
    } finally {
      const endTime = performance.now();
      setDebugInfo(`总执行时间${(endTime - startTime).toFixed(2)}ms`);
    }
  };

  const formatCode = () => {
    if (editorRef.current) {
      const code = editorRef.current.innerText;
      if (!code.trim()) {
        showToast('请先输入代码');
        return;
      }
      const formatted = beautify(code, {
        indent_size: 4,
        space_in_empty_paren: true
      });
      editorRef.current.innerText = formatted;
    }
  };

  const resetCode = () => {
    if (editorRef.current) {
      editorRef.current.innerText = '';
    }
    setConsoleOutput('');
    setDebugInfo('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      document.execCommand('insertText', false, '    ');
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-[#1e1e1e] text-white overflow-hidden relative">
      {/* Toast Notification */}
      <div 
        className={`fixed top-8 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ease-in-out ${
          toast.visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2 px-4 py-2 bg-white text-gray-800 rounded-lg shadow-lg border border-gray-100 min-w-[200px] justify-center">
          <svg viewBox="64 64 896 896" focusable="false" data-icon="info-circle" width="1.2em" height="1.2em" fill="currentColor" aria-hidden="true" className="text-blue-500">
            <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z"></path>
            <path d="M464 336a48 48 0 1096 0 48 48 0 10-96 0zm72 112h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V456c0-4.4-3.6-8-8-8z"></path>
          </svg>
          <span className="text-sm font-normal">{toast.message}</span>
        </div>
      </div>

      {/* Left Area */}
      <div id="editor-container" className="flex flex-col w-full md:w-1/2 h-1/2 md:h-full border-r border-gray-700">
        {/* Button Area */}
        <div id="btn" className="flex items-center gap-4 p-4 bg-[#3a3a3a] border-b border-gray-700">
          <button
            id="run-code"
            onClick={runCode}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded transition-colors"
          >
            运行
          </button>
          <button
            id="format-code"
            onClick={formatCode}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
          >
            格式化
          </button>
          <button
            id="reset-code"
            onClick={resetCode}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
          >
            重置
          </button>
        </div>

        {/* Code Editor */}
        <div
          id="code-editor"
          ref={editorRef}
          contentEditable="true"
          suppressContentEditableWarning={true}
          spellCheck="false"
          onKeyDown={handleKeyDown}
          className="flex-1 p-4 font-mono text-sm outline-none overflow-auto bg-[#1e1e1e] text-gray-300 whitespace-pre"
          style={{ fontFamily: 'Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace' }}
        />
      </div>

      {/* Right Area (Preview) */}
      <div id="debug-panel" className="flex flex-col w-full md:w-1/2 h-1/2 md:h-full bg-[#1e1e1e]">
        {/* Console Output */}
        <div className="panel-section flex flex-col h-1/2 border-b border-gray-700">
          <h3 className="p-2 bg-[#2d2d2d] text-gray-400 text-sm font-semibold uppercase tracking-wider">
            控制台输出
          </h3>
          <pre
            id="console-output"
            className="flex-1 p-4 font-mono text-sm overflow-auto text-green-400 whitespace-pre-wrap"
          >
            {consoleOutput}
          </pre>
        </div>

        {/* Debug Info */}
        <div className="panel-section flex flex-col h-1/2">
          <h3 className="p-2 bg-[#2d2d2d] text-gray-400 text-sm font-semibold uppercase tracking-wider">
            调试信息
          </h3>
          <pre
            id="debug-output"
            className="flex-1 p-4 font-mono text-sm overflow-auto text-blue-400 whitespace-pre-wrap"
          >
            {debugInfo}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default CodeLab;
