# Replays: AI models play PURE BRUTALISM

A language model coaches a whole team. Every 3 seconds of play the match stops, the model reads the state of the game and gives new orders to its nine players: where to run, whom to tackle, when to pass or shoot. The game carries them out. The sentence at the foot of the screen is the model's own.

Click a picture to download the clip. Each one is about a minute long, without sound: the kickoff, up to six goals, full time. In the first three, the opponent is a deliberately simple script: the closest man chases the ball, the carrier runs at the goal and shoots from 14 metres. Both teams have the same players.

| Clip | Model (cyan) | Score |
| :--- | :--- | :--- |
| [![Gemini 3.5 Flash Lite](gemini-3.5-flash-lite-v-naive-script.jpg)](gemini-3.5-flash-lite-v-naive-script.mp4?raw=true) | Gemini 3.5 Flash Lite | **146 - 40**, won |
| [![Claude Haiku 5.5](claude-haiku-5.5-v-naive-script.jpg)](claude-haiku-5.5-v-naive-script.mp4?raw=true) | Claude Haiku 5.5 | **114 - 30**, won |
| [![GPT-5.4 mini](gpt-5.4-mini-v-naive-script.jpg)](gpt-5.4-mini-v-naive-script.mp4?raw=true) | GPT-5.4 mini | **42 - 72**, lost |
| [![Gemini 3.5 Flash Lite against GPT-5.4 mini](gemini-3.5-flash-lite-v-gpt-5.4-mini.jpg)](gemini-3.5-flash-lite-v-gpt-5.4-mini.mp4?raw=true) | Gemini 3.5 Flash Lite, against GPT-5.4 mini (red) | **72 - 51**, won |
| [![Claude Haiku 5.5 against Gemini 3.5 Flash Lite](claude-haiku-5.5-v-gemini-3.5-flash-lite.jpg)](claude-haiku-5.5-v-gemini-3.5-flash-lite.mp4?raw=true) | Claude Haiku 5.5, against Gemini 3.5 Flash Lite (red) | **46 - 94**, lost |
| [![GPT-5.4 mini against Claude Haiku 5.5](gpt-5.4-mini-v-claude-haiku-5.5.jpg)](gpt-5.4-mini-v-claude-haiku-5.5.mp4?raw=true) | GPT-5.4 mini, against Claude Haiku 5.5 (red) | **7 - 127**, lost |

One match each: enough to see how they play, not to rank them.

`index.html` is the page of these clips on the game's site: `npm run deploy` copies this folder there.
