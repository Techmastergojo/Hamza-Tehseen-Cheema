import React, { useState, useEffect, useRef } from 'react';

// --- Generators for Sorting Algorithms ---

export function* bubbleSortGenerator(arr) {
  let a = [...arr];
  let n = a.length;
  let stats = { comparisons: 0, swaps: 0 };
  
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      stats.comparisons++;
      yield { 
        array: [...a], 
        activeIndices: [j, j + 1], 
        swapIndices: [], 
        sortedIndices: Array.from({ length: i }, (_, k) => n - 1 - k),
        stats: { ...stats },
        message: `Comparing element at ${j} (${a[j]}) and ${j + 1} (${a[j+1]})`
      };
      
      if (a[j] > a[j + 1]) {
        stats.swaps++;
        let temp = a[j];
        a[j] = a[j + 1];
        a[j + 1] = temp;
        yield { 
          array: [...a], 
          activeIndices: [], 
          swapIndices: [j, j + 1], 
          sortedIndices: Array.from({ length: i }, (_, k) => n - 1 - k),
          stats: { ...stats },
          message: `Swapped elements at index ${j} and ${j + 1}`
        };
      }
    }
  }
  yield { 
    array: [...a], 
    activeIndices: [], 
    swapIndices: [], 
    sortedIndices: Array.from({ length: n }, (_, k) => k),
    stats: { ...stats },
    message: "Sorting completed successfully."
  };
}

export function* quickSortGenerator(arr) {
  let a = [...arr];
  let sorted = new Set();
  let stats = { comparisons: 0, swaps: 0 };

  function* partition(low, high) {
    let pivot = a[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      stats.comparisons++;
      yield { 
        array: [...a], 
        activeIndices: [j, high], 
        swapIndices: [], 
        sortedIndices: [...sorted],
        stats: { ...stats },
        message: `Comparing element at ${j} (${a[j]}) with pivot at ${high} (${pivot})`
      };
      if (a[j] < pivot) {
        i++;
        stats.swaps++;
        let temp = a[i];
        a[i] = a[j];
        a[j] = temp;
        yield { 
          array: [...a], 
          activeIndices: [], 
          swapIndices: [i, j], 
          sortedIndices: [...sorted],
          stats: { ...stats },
          message: `Swapped elements at ${i} and ${j}`
        };
      }
    }
    stats.swaps++;
    let temp = a[i + 1];
    a[i + 1] = a[high];
    a[high] = temp;
    yield { 
      array: [...a], 
      activeIndices: [], 
      swapIndices: [i + 1, high], 
      sortedIndices: [...sorted],
      stats: { ...stats },
      message: `Placed pivot at correct position ${i + 1}`
    };
    return i + 1;
  }

  function* quickSortHelper(low, high) {
    if (low < high) {
      let pi = yield* partition(low, high);
      sorted.add(pi);
      yield* quickSortHelper(low, pi - 1);
      yield* quickSortHelper(pi + 1, high);
    } else if (low === high) {
      sorted.add(low);
    }
  }

  yield* quickSortHelper(0, a.length - 1);
  yield { 
    array: [...a], 
    activeIndices: [], 
    swapIndices: [], 
    sortedIndices: Array.from({ length: a.length }, (_, k) => k),
    stats: { ...stats },
    message: "Sorting completed successfully."
  };
}

export function* mergeSortGenerator(arr) {
  let a = [...arr];
  let sorted = new Set();
  let stats = { comparisons: 0, swaps: 0 }; // swaps here acts as array writes

  function* merge(low, mid, high) {
    let temp = [];
    let i = low, j = mid + 1;
    while (i <= mid && j <= high) {
      stats.comparisons++;
      yield { 
        array: [...a], 
        activeIndices: [i, j], 
        swapIndices: [], 
        sortedIndices: [...sorted],
        stats: { ...stats },
        message: `Comparing sub-array values at ${i} (${a[i]}) and ${j} (${a[j]})`
      };
      if (a[i] <= a[j]) {
        temp.push(a[i++]);
      } else {
        temp.push(a[j++]);
      }
    }
    while (i <= mid) {
      temp.push(a[i++]);
    }
    while (j <= high) {
      temp.push(a[j++]);
    }
    for (let k = 0; k < temp.length; k++) {
      stats.swaps++; // Increment writes
      a[low + k] = temp[k];
      yield { 
        array: [...a], 
        activeIndices: [], 
        swapIndices: [low + k], 
        sortedIndices: [...sorted],
        stats: { ...stats },
        message: `Writing merged value ${temp[k]} back to position ${low + k}`
      };
    }
  }

  function* mergeSortHelper(low, high) {
    if (low < high) {
      let mid = Math.floor((low + high) / 2);
      yield* mergeSortHelper(low, mid);
      yield* mergeSortHelper(mid + 1, high);
      yield* merge(low, mid, high);
    }
  }

  yield* mergeSortHelper(0, a.length - 1);
  yield { 
    array: [...a], 
    activeIndices: [], 
    swapIndices: [], 
    sortedIndices: Array.from({ length: a.length }, (_, k) => k),
    stats: { ...stats },
    message: "Sorting completed successfully."
  };
}

// --- React Component ---

const DEFAULT_ARRAY_SIZE = 12;

export default function SortingVisualizer() {
  const [array, setArray] = useState([]);
  const [algo, setAlgo] = useState('Bubble');
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(300); // ms delay
  const [activeIndices, setActiveIndices] = useState([]);
  const [swapIndices, setSwapIndices] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);
  const [stepMsg, setStepMsg] = useState('Generate an array and press start.');
  const [metrics, setMetrics] = useState({ comparisons: 0, swaps: 0, steps: 0 });

  const generatorRef = useRef(null);
  const timerRef = useRef(null);
  const arrayStateRef = useRef([]);

  // Generate a random array
  const generateNewArray = () => {
    const newArr = Array.from({ length: DEFAULT_ARRAY_SIZE }, () => Math.floor(Math.random() * 90) + 10);
    setArray(newArr);
    arrayStateRef.current = newArr;
    resetState();
  };

  const resetState = () => {
    setIsPlaying(false);
    setActiveIndices([]);
    setSwapIndices([]);
    setSortedIndices([]);
    setMetrics({ comparisons: 0, swaps: 0, steps: 0 });
    setStepMsg('Array initialized. Select algorithm and start.');
    generatorRef.current = null;
    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    generateNewArray();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Set up the appropriate generator
  const getGenerator = (arr) => {
    switch (algo) {
      case 'Bubble':
        return bubbleSortGenerator(arr);
      case 'Quick':
        return quickSortGenerator(arr);
      case 'Merge':
        return mergeSortGenerator(arr);
      default:
        return bubbleSortGenerator(arr);
    }
  };

  // Perform a single step of the generator
  const stepForward = () => {
    if (!generatorRef.current) {
      generatorRef.current = getGenerator(arrayStateRef.current);
    }

    const { value, done } = generatorRef.current.next();
    
    if (done) {
      setIsPlaying(false);
      if (timerRef.current) clearInterval(timerRef.current);
      setStepMsg('Sorting complete.');
      return false;
    }

    // Update state based on yielded values
    setArray(value.array);
    setActiveIndices(value.activeIndices || []);
    setSwapIndices(value.swapIndices || []);
    setSortedIndices(value.sortedIndices || []);
    setStepMsg(value.message || '');
    setMetrics((prev) => ({
      comparisons: value.stats?.comparisons || prev.comparisons,
      swaps: value.stats?.swaps || prev.swaps,
      steps: prev.steps + 1
    }));

    return true;
  };

  // Toggle playing state
  const handlePlayPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (timerRef.current) clearInterval(timerRef.current);
    } else {
      setIsPlaying(true);
      // Run right away
      const hasNext = stepForward();
      if (hasNext) {
        timerRef.current = setInterval(() => {
          const continued = stepForward();
          if (!continued) {
            setIsPlaying(false);
          }
        }, speed);
      }
    }
  };

  // Adjust play speed dynamically
  useEffect(() => {
    if (isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        const continued = stepForward();
        if (!continued) {
          setIsPlaying(false);
        }
      }, speed);
    }
  }, [speed]);

  return (
    <div className="sandbox-panel" data-testid="sorting-visualizer">
      <div className="sandbox-header">
        <h3 className="sandbox-title font-serif">Algorithmic Complexity Playground // Sorting</h3>
        <p className="sandbox-description">
          Trace structural mutation states of key data manipulation algorithms. Watch active pivots, comparisons, and memory writes swap element positions in real-time.
        </p>
      </div>

      <div className="sandbox-controls">
        <div className="control-group">
          <label className="font-mono">ALGORITHM</label>
          <div className="btn-group">
            {['Bubble', 'Quick', 'Merge'].map((name) => (
              <button
                key={name}
                onClick={() => { setAlgo(name); resetState(); }}
                className={`btn btn-secondary ${algo === name ? 'active' : ''}`}
                disabled={isPlaying}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group flex-row">
          <button onClick={handlePlayPause} className="btn btn-primary" data-testid="play-btn">
            {isPlaying ? 'PAUSE' : 'PLAY'}
          </button>
          <button onClick={stepForward} className="btn btn-secondary" disabled={isPlaying} data-testid="step-btn">
            STEP
          </button>
          <button onClick={generateNewArray} className="btn btn-secondary" disabled={isPlaying}>
            RANDOMIZE
          </button>
        </div>

        <div className="control-group">
          <label className="font-mono" htmlFor="speed-slider">
            INTERVAL: {speed}ms
          </label>
          <input
            id="speed-slider"
            type="range"
            min="50"
            max="1000"
            step="50"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="slider"
          />
        </div>
      </div>

      <div className="sandbox-display-grid">
        {/* Sorting Bars Container */}
        <div className="visualizer-canvas">
          {array.map((val, idx) => {
            let stateClass = '';
            if (activeIndices.includes(idx)) stateClass = 'active';
            else if (swapIndices.includes(idx)) stateClass = 'swap';
            else if (sortedIndices.includes(idx)) stateClass = 'sorted';

            return (
              <div key={idx} className={`visualizer-row ${stateClass}`} data-testid={`bar-${idx}`}>
                <span className="row-index font-mono">{idx}</span>
                <div className="row-bar-container">
                  <div 
                    className="row-bar" 
                    style={{ width: `${(val / 100) * 100}%` }}
                  />
                </div>
                <span className="row-value font-mono">{val}</span>
              </div>
            );
          })}
        </div>

        {/* Diagnostics & Info Panel */}
        <div className="diagnostics-panel">
          <h4 className="diagnostics-title font-mono">DIAGNOSTICS PANEL</h4>
          
          <div className="diagnostic-metrics">
            <div className="metric-box">
              <span className="metric-label font-mono">COMPARISONS</span>
              <span className="metric-val font-serif" data-testid="compare-count">{metrics.comparisons}</span>
            </div>
            <div className="metric-box">
              <span className="metric-label font-mono">
                {algo === 'Merge' ? 'ARRAY WRITES' : 'SWAPS'}
              </span>
              <span className="metric-val font-serif" data-testid="swap-count">{metrics.swaps}</span>
            </div>
            <div className="metric-box">
              <span className="metric-label font-mono">TOTAL STEPS</span>
              <span className="metric-val font-serif">{metrics.steps}</span>
            </div>
          </div>

          <div className="diagnostic-logs">
            <span className="logs-header font-mono">ENGINE MESSAGE</span>
            <p className="log-text font-mono">{stepMsg}</p>
          </div>

          <div className="diagnostic-complexity font-mono">
            <span className="logs-header">TIME COMPLEXITY</span>
            <div className="complexity-grid">
              <div>Worst: <strong>{algo === 'Bubble' ? 'O(n²)' : algo === 'Quick' ? 'O(n²)' : 'O(n log n)'}</strong></div>
              <div>Average: <strong>{algo === 'Bubble' ? 'O(n²)' : algo === 'Quick' ? 'O(n log n)' : 'O(n log n)'}</strong></div>
              <div>Space: <strong>{algo === 'Bubble' ? 'O(1)' : algo === 'Quick' ? 'O(log n)' : 'O(n)'}</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
