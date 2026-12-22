# Manufacturing Point — 150 improvements (build 2026-12-04-r39)

Produced by Jack Orville Rose Jr.

Every item below is in this release. Items without a mark were exercised by the automated headless-Chrome checks (93 checks, all passing). Items marked (reviewed) were read in the code and seen working where possible, but no automated check covers them. Nothing here was tested on a real phone or by a person.


## Search and navigation
1. Search window (command palette) opened with / or Ctrl+K, or the 🔍 buttons
2. Station search by name, with every word in the query required to match
3. Exact station id jump: typing an id such as W15 puts that station first
4. Plant search by code and name, showing station count and how much you have explored
5. Standards search: s: prefix, and automatic when the query contains a number
6. Hazards search: h: prefix
7. Actions search: > prefix runs any of 21 tool actions
8. Glossary terms appear in search results
9. Recent stations shown when the search box is empty
10. Bookmarked stations shown when the search box is empty
11. Last five searches shown when the box is empty and can be rerun
12. Matching text highlighted in results
13. Colour-coded result type labels (station, plant, standard, hazard, term, action)
14. Visited ✓, bookmark ★ and note ✎ markers on results
15. Keyboard control of results (↑ ↓ Enter Esc) with combobox, listbox and active-descendant roles for screen readers
16. Result list capped at 60 with a count of what is left
17. Helpful message when nothing matches
18. Search fills the screen on phones (reviewed)
19. Search input debounced so typing stays smooth (reviewed)
20. Search index built once, on first use
21. Clicking outside the search window closes it (reviewed)
22. Esc closes the search window even when other parts of the page handle Esc
23. Deep link #st=ID opens a station after the start screen
24. Deep link #plant=ID opens a plant
25. Address bar updated as you select, without adding history entries
26. Browser back/forward and edited links (hashchange) move to the linked station or plant (reviewed)
27. Page title shows the selected station or plant
28. Screen readers hear the name of the newly selected station or plant (reviewed)
29. Station history: Alt+← and Alt+→ step back and forward through stations you opened
30. Search button added to the top bar, so phones can search without opening the menu

## Station tool bar
31. Tool bar on the Station tab, placed outside the live-updating panel so it does not flicker and keyboard focus stays put
32. Chip with plant code, level name and how many of the plant's stations you have seen
33. Plant button opens the plant overview
34. Previous station on the production route
35. Next station on the production route
36. Route window: every route step with operation, minutes, check, total planned minutes and links
37. Bookmark toggle on the bar and with the B key
38. Personal notes per station on the bar and with the N key, saved as you type
39. Note indicator on the bar when a station has a note
40. Character count in the notes window (4,000 limit)
41. Delete a note
42. All notes window with search and links back to each station
43. Download all notes as a text file
44. Quick question about the open station
45. More menu with sharing and export tools
46. Copy a link that opens this station (reviewed)
47. Copy a plain-text summary (plant, level, standards, hazards, PPE, steps, your note) (reviewed)
48. Download the station's tags as CSV, with live values where available
49. Download a plant's station list as CSV (with your visited dates)
50. Printable station sheet in a new window (reviewed)
51. Compare two stations side by side, with shared standards listed

## Progress and badges
52. Stations you open are remembered as visited
53. My progress window: stations visited, sites fully explored, courses passed, streak, games, badges
54. Per-site explored percentage table with a filter
55. Quality University courses passed counted from your course progress
56. Daily streak, best streak and total days (reviewed)
57. 20 badges for exploring, bookmarking, notes, games, daily challenges, streaks and courses
58. Toast when a badge is earned (at most two at once) (reviewed)
59. Badge gallery showing earned and locked badges
60. Badge count shown on the Progress button
61. Export progress to a JSON file
62. Import a progress file: checked, size-limited and merged with what is already there (reviewed)
63. Reset the tools' data after a confirmation (simulator saves and course progress are not touched) (reviewed)
64. Next unvisited station, preferring the current plant (reviewed)
65. Random station (reviewed)
66. This-session window: time spent and the stations opened this session

## Practice games
67. Hazard spotter game
68. Standards match game
69. PPE check game
70. First step game (station sequences)
71. Where is it? game (which site has the station)
72. Mixed game
73. Wrong answers are checked so they are never also correct for that station (tested 30 rounds per type)
74. Each answer explains the station data and links to the station
75. Answer with keys 1 to 4
76. Right and wrong answers marked with ✓ and ✗ as well as colour, so colour is never the only signal (reviewed)
77. Timed mode: 20 seconds a question with a countdown bar (reviewed)
78. Best score kept for each game
79. Daily challenge: the same 5 questions for everyone on a given day, once a day, result kept
80. Dot on the Practice button while today's daily challenge is open
81. Practise on the current plant only
82. Practise on your bookmarked stations
83. Review of missed questions at the end, with links to the stations
84. Short tones for right and wrong answers (can be turned off; silent when the simulator sound is off) (reviewed)
85. Short vibration for answers on phones (can be turned off) (reviewed)
86. Game menu showing best scores

## Reference tools
87. Glossary of 40 plant, quality and safety terms
88. Glossary filter
89. Unit converter: temperature, pressure, length, mass, flow and torque with exact factors
90. Copy converter results
91. Standards index: every standard named on the campus with station counts and links
92. Hazards index with station counts and links
93. PPE index with station counts and links
94. Filter box on every index

## Settings
95. More settings window (adds to the gear menu)
96. Reduce motion setting, independent of the system setting (reviewed)
97. Easier reading spacing setting
98. Underline links setting (reviewed)
99. Larger buttons setting (44-pixel targets) (reviewed)
100. Pause the simulation clock while the tab is hidden, with a welcome-back note (reviewed)
101. Frame rate and memory display
102. Frame-rate advice when the rate stays below 20 for 15 seconds (reviewed)
103. Break reminder every 45 minutes (off by default) (reviewed)
104. Game sounds on or off
105. Vibration on or off
106. Reset these settings (reviewed)
107. Settings saved in this browser with safe defaults if storage is unreadable (reviewed)

## Accessibility and polish
108. Skip link to the information panel
109. Keyboard focus kept inside open windows (Tab and Shift+Tab wrap)
110. Focus returns to the control that opened a window when it closes
111. Clicking the dimmed area outside a window closes it
112. Icon-only buttons get a tooltip from their accessible name
113. Panel tabs get tab roles and aria-selected for screen readers
114. Toasts can be dismissed with a click or tap
115. Consistent visible focus ring
116. touch-action: manipulation on controls to stop double-tap zoom delays (reviewed)
117. Text inputs at least 16 px on small screens so phones do not zoom in (reviewed)
118. Safe-area padding for phones with notches and rounded corners (reviewed)
119. 44-pixel touch targets on coarse pointers for the menu, speed controls, tabs and tool bar (reviewed)
120. Thin styled scrollbars in panels and windows (reviewed)
121. Selection highlight in the brand colour (reviewed)
122. Window header stays visible while a long window scrolls (reviewed)
123. Print stylesheet so windows print without the 3D view and controls (reviewed)
124. Keyboard shortcuts window (?)
125. Fullscreen with F or a button, with messages where it is not allowed (reviewed)
126. Shortcuts ignored while typing, while the mouse is captured in walk mode, on the start screen and over Quality University, Lessons Learned, story and Tycoon screens (reviewed)
127. New tool buttons in the plant menu

## Stability and diagnostics
128. Page errors recorded in a session log
129. One friendly message for unexpected errors at most every 30 seconds (reviewed)
130. Unhandled promise rejections recorded (reviewed)
131. Diagnostics window: build, browser, screen, graphics, memory, storage used and errors, with Copy
132. Check for update compares the build on the server and offers a reload (reviewed)
133. Warning if the browser takes the 3D graphics away, and a note when they come back (only if the view is still on screen after 4 seconds) (reviewed)
134. Message when the connection drops (reviewed)
135. Message when the connection returns (reviewed)
136. One warning if browser storage is full or blocked (reviewed)
137. Stored tool data read with safe JSON parsing and defaults (reviewed)
138. The new module will not run twice if loaded twice (reviewed)
139. Copy falls back to a hidden text box where the clipboard API is not allowed (reviewed)
140. Clear message when a print window is blocked by the browser (reviewed)
141. Clear message when a download fails (reviewed)

## Content, start-up and install
142. Help window no longer shows the out-of-date "version 1, 61 stations" text; it shows live site and station counts and the build
143. Help window gains a section on the new tools with What's new and shortcut buttons
144. Header shows the current build instead of "v2"
145. What's new window for this release, and a one-time note after an update
146. Meta description for search engines and link previews
147. Theme colour for mobile browser bars (reviewed)
148. Web app manifest and icon so the simulator can be installed from the browser
149. Home-screen meta tags and touch icon for phones (reviewed)
150. Google Fonts loaded without blocking the first paint, with a fallback for browsers without scripts (reviewed)
