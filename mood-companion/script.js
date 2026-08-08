/* =========================================================
   ISLAMIC MOOD COMPANION - script.js
   DSA Concepts:
     1. Array      -> moodDatabase (O(1) indexed access)
     2. Queue       -> recentSearches (FIFO, O(1) enqueue/dequeue)
     3. Stack        -> viewHistory (LIFO, O(1) push/pop) - Back button
     4. Merge Sort    -> sortMoodsAlphabetically (O(n log n))
   ========================================================= */

// ---------------------------------------------------------
// 1. ARRAY: Mood Database (struct-like objects in an array)
// ---------------------------------------------------------
const moodDatabase = [
  {
    name: "Happy",
    emoji: "😊",
    ayah: 'Ayah: "And He found you poor and made you rich." (Surah Ad-Duha 93:8)',
    hadith: 'Hadith: "He who does not thank people, does not thank Allah." (Tirmidhi)',
    tips: [
      "Say Alhamdulillah often.",
      "Share your happiness with family.",
      "Give Sadaqah as a sign of gratitude.",
      "Pray Salat-ul-Shukr (gratitude prayer)."
    ]
  },
  {
    name: "Sad",
    emoji: "😔",
    ayah: 'Ayah: "Indeed, with hardship comes ease." (Surah Ash-Sharh 94:6)',
    hadith: "Hadith: \"The believer's affair is always good.\" (Sahih Muslim)",
    tips: [
      "Pray two rakaat Nafl.",
      "Recite Surah Ar-Rahman.",
      "Make sincere dua.",
      "Talk to family members.",
      "Remember Allah frequently."
    ]
  },
  {
    name: "Anxiety",
    emoji: "😟",
    ayah: 'Ayah: "Verily, in the remembrance of Allah do hearts find rest." (Surah Ar-Ra\'d 13:28)',
    hadith: 'Hadith: "No fatigue, nor disease, nor sorrow befalls a Muslim, but Allah expiates some of his sins for it." (Sahih Bukhari)',
    tips: [
      "Recite Astaghfirullah repeatedly.",
      "Perform slow, mindful Wudu.",
      "Recite Surah Al-Inshirah.",
      "Engage in deep breathing while doing Tasbeeh."
    ]
  },
  {
    name: "Depression",
    emoji: "😞",
    ayah: 'Ayah: "So do not weaken and do not grieve, and you will be superior." (Surah Aal-e-Imran 3:139)',
    hadith: 'Hadith: "Whoever Allah wants good for, He afflicts him with hardship." (Sahih Bukhari)',
    tips: [
      "Maintain the five daily prayers consistently.",
      "Seek support from family or a trusted friend.",
      "Recite Surah Yusuf for patience in hardship.",
      "Consider speaking with a counselor alongside spiritual practice."
    ]
  },
  {
    name: "Stress",
    emoji: "😣",
    ayah: 'Ayah: "And whoever relies upon Allah - then He is sufficient for him." (Surah At-Talaq 65:3)',
    hadith: 'Hadith: "Whoever puts his trust in Allah, He will be sufficient for him." (Ahmad)',
    tips: [
      "Take a short break and pray two rakaat.",
      "Recite Surah Al-Fatiha with reflection.",
      "Organize tasks and pace yourself.",
      "Make dua for ease before starting work."
    ]
  },
  {
    name: "Angry",
    emoji: "😠",
    ayah: 'Ayah: "Those who restrain anger and forgive people - Allah loves the doers of good." (Surah Aal-e-Imran 3:134)',
    hadith: 'Hadith: "The strong is not the one who overcomes people by his strength, but the strong is the one who controls himself when angry." (Sahih Bukhari)',
    tips: [
      "Say 'Astaghfirullah' and sit down if standing.",
      "Perform Wudu to cool down.",
      "Leave the situation temporarily.",
      "Recite a portion of Quran to calm the heart."
    ]
  },
  {
    name: "Lonely",
    emoji: "🥺",
    ayah: 'Ayah: "And He is with you wherever you are." (Surah Al-Hadid 57:4)',
    hadith: 'Hadith: "Allah is closer to you than your jugular vein." (Reflected from Quran 50:16 & Hadith teachings)',
    tips: [
      "Increase remembrance (Dhikr) of Allah.",
      "Call or visit a family member.",
      "Join a community gathering or masjid activity.",
      "Recite dua for companionship and ease."
    ]
  },
  {
    name: "Fear",
    emoji: "😨",
    ayah: 'Ayah: "Allah is sufficient for us, and He is the best Disposer of affairs." (Surah Aal-e-Imran 3:173)',
    hadith: 'Hadith: "Whoever says: Hasbunallahu wa ni\'mal wakeel, Allah will suffice him." (Sahih Bukhari)',
    tips: [
      "Recite the dua of Prophet Ibrahim (AS) — Hasbunallahu wa ni'mal wakeel.",
      "Recite Surah Al-Falaq and An-Nas.",
      "Trust in Allah's plan and seek His protection.",
      "Make wudu and pray two rakaat for courage."
    ]
  },
  {
    name: "Confused",
    emoji: "😕",
    ayah: 'Ayah: "And whoever fears Allah - He will make for him a way out." (Surah At-Talaq 65:2)',
    hadith: 'Hadith: "When you are uncertain, perform Istikhara." (Sahih Bukhari)',
    tips: [
      "Perform Salat al-Istikhara for guidance.",
      "Seek advice from knowledgeable, trustworthy people.",
      "Make dua: 'Rabbi zidni ilma' (My Lord, increase me in knowledge).",
      "Take time before making major decisions."
    ]
  },
  {
    name: "Motivated",
    emoji: "💪",
    ayah: 'Ayah: "So remember Me; I will remember you." (Surah Al-Baqarah 2:152)',
    hadith: 'Hadith: "The most beloved deeds to Allah are those done consistently, even if small." (Sahih Bukhari)',
    tips: [
      "Set a small consistent goal for today.",
      "Begin tasks with Bismillah.",
      "Use this energy for productive worship and work.",
      "Make dua to sustain this motivation."
    ]
  }
];

// ---------------------------------------------------------
// 2. QUEUE: Recently Searched Moods (FIFO)
// ---------------------------------------------------------
class MoodQueue {
  constructor(maxSize = 6) {
    this.items = [];
    this.maxSize = maxSize;
  }
  enqueue(moodName) {                 // O(1)
    if (this.items.length >= this.maxSize) this.dequeue();
    this.items.push(moodName);
  }
  dequeue() {                         // O(1) amortized
    return this.items.shift();
  }
  toArray() {
    return [...this.items];
  }
}

// ---------------------------------------------------------
// 3. STACK: Viewing History (LIFO) - Back button
// ---------------------------------------------------------
class MoodStack {
  constructor() {
    this.items = [];
  }
  push(moodName) {                    // O(1)
    this.items.push(moodName);
  }
  pop() {                             // O(1)
    return this.items.pop();
  }
  peek() {
    return this.items[this.items.length - 1];
  }
}

// ---------------------------------------------------------
// 4. MERGE SORT: Sort moods alphabetically (Divide & Conquer)
//    O(n log n) best/average/worst
// ---------------------------------------------------------
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i].name.localeCompare(right[j].name) <= 0) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }
  return result.concat(left.slice(i)).concat(right.slice(j));
}

// ---------------------------------------------------------
// SEARCH: Linear search through array by mood name - O(n)
// ---------------------------------------------------------
function findMood(name) {
  return moodDatabase.find(m => m.name === name) || null;
}

// ---------------------------------------------------------
// APP STATE
// ---------------------------------------------------------
const searchQueue = new MoodQueue(6);
const viewStack = new MoodStack();
let activeMoodName = null;

// ---------------------------------------------------------
// DOM REFERENCES
// ---------------------------------------------------------
const moodGrid = document.getElementById("moodGrid");
const resultSection = document.getElementById("resultSection");
const historyPanel = document.getElementById("historyPanel");
const sortPanel = document.getElementById("sortPanel");

const resultMoodName = document.getElementById("resultMoodName");
const resultAyah = document.getElementById("resultAyah");
const resultHadith = document.getElementById("resultHadith");
const resultTips = document.getElementById("resultTips");

const queueDisplay = document.getElementById("queueDisplay");
const sortedList = document.getElementById("sortedList");

// ---------------------------------------------------------
// RENDER: Mood selection buttons (from Array)
// ---------------------------------------------------------
function renderMoodGrid() {
  moodGrid.innerHTML = "";
  moodDatabase.forEach(mood => {
    const btn = document.createElement("button");
    btn.className = "mood-btn";
    btn.dataset.mood = mood.name;
    btn.innerHTML = `<span class="emoji">${mood.emoji}</span><span>${mood.name}</span>`;
    btn.addEventListener("click", () => selectMood(mood.name));
    moodGrid.appendChild(btn);
  });
}

// ---------------------------------------------------------
// UI: Highlight the currently active mood tile
// ---------------------------------------------------------
function setActiveMoodTile(name) {
  activeMoodName = name;
  document.querySelectorAll(".mood-btn").forEach(btn => {
    btn.classList.toggle("is-active", btn.dataset.mood === name);
  });
}

// ---------------------------------------------------------
// ACTION: Select a mood -> search, display, enqueue, push
// ---------------------------------------------------------
function selectMood(name) {
  const mood = findMood(name);
  if (!mood) return;

  showResult(mood);
  searchQueue.enqueue(mood.name);   // Save in Queue
  viewStack.push(mood.name);        // Save in Stack

  hidePanels(["historyPanel", "sortPanel"]);
}

function showResult(mood) {
  resultMoodName.textContent = `${mood.emoji} ${mood.name}`;
  resultAyah.textContent = mood.ayah;
  resultHadith.textContent = mood.hadith;
  resultTips.innerHTML = "";
  mood.tips.forEach(tip => {
    const li = document.createElement("li");
    li.textContent = tip;
    resultTips.appendChild(li);
  });
  resultSection.classList.remove("hidden");
  setActiveMoodTile(mood.name);

  // Bring the result into view smoothly, mainly helpful on small screens
  requestAnimationFrame(() => {
    resultSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

function hidePanels(ids) {
  ids.forEach(id => document.getElementById(id).classList.add("hidden"));
}

// ---------------------------------------------------------
// ACTION: Show Queue (search history)
// ---------------------------------------------------------
function renderQueue() {
  const items = searchQueue.toArray();
  queueDisplay.innerHTML = "";
  if (items.length === 0) {
    queueDisplay.innerHTML = `<p class="empty-msg">No search history yet.</p>`;
    return;
  }
  items.forEach((name, idx) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    const prefix = idx === 0 ? "Front: " : "";
    const suffix = idx === items.length - 1 ? " (Rear)" : "";
    chip.textContent = `${prefix}${name}${suffix}`;
    queueDisplay.appendChild(chip);
  });
}

// ---------------------------------------------------------
// ACTION: Back button (pop from Stack)
// ---------------------------------------------------------
function goBack() {
  const popped = viewStack.pop();
  if (!popped) {
    alert("No previous mood in history to go back to.");
    return;
  }
  const previous = viewStack.peek();
  if (previous) {
    const mood = findMood(previous);
    showResult(mood);
  } else {
    resultSection.classList.add("hidden");
    setActiveMoodTile(null);
    alert(`Removed "${popped}" from history. No earlier mood to show.`);
  }
}

// ---------------------------------------------------------
// ACTION: Merge sort display
// ---------------------------------------------------------
function renderSorted() {
  const sorted = mergeSort(moodDatabase);
  sortedList.innerHTML = "";
  sorted.forEach(mood => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = `${mood.emoji} ${mood.name}`;
    sortedList.appendChild(chip);
  });
}

// ---------------------------------------------------------
// EVENT WIRING
// ---------------------------------------------------------
document.getElementById("historyBtn").addEventListener("click", () => {
  renderQueue();
  hidePanels(["sortPanel"]);
  resultSection.classList.add("hidden");
  historyPanel.classList.remove("hidden");
});

document.getElementById("sortBtn").addEventListener("click", () => {
  renderSorted();
  hidePanels(["historyPanel"]);
  resultSection.classList.add("hidden");
  sortPanel.classList.remove("hidden");
});

document.getElementById("backBtn").addEventListener("click", () => {
  hidePanels(["historyPanel", "sortPanel"]);
  goBack();
});

document.getElementById("closeResult").addEventListener("click", () => {
  resultSection.classList.add("hidden");
});
document.getElementById("closeHistory").addEventListener("click", () => {
  historyPanel.classList.add("hidden");
});
document.getElementById("closeSort").addEventListener("click", () => {
  sortPanel.classList.add("hidden");
});

// Close any open panel with the Escape key for keyboard-friendly use
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    hidePanels(["historyPanel", "sortPanel"]);
    resultSection.classList.add("hidden");
  }
});

// ---------------------------------------------------------
// INIT
// ---------------------------------------------------------
renderMoodGrid();
