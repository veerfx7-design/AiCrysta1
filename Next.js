<!DOCTYPE html>
<html lang="hi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI CRYSTA PRO</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body {
            /* फोटो वाला गहरा लाल/बैंगनी ग्रेडिएंट */
            background: radial-gradient(circle at top, #4a0e0e 0%, #1a0a2a 100%);
            min-height: 100vh;
            color: white;
            font-family: 'Inter', sans-serif;
        }
        .glass {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(15px);
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .search-btn-gradient {
            background: linear-gradient(90deg, #ff416c, #ffb75e);
        }
    </style>
</head>
<body class="flex flex-col items-center p-6">

    <div class="mt-10 mb-8 text-center">
        <img src="https://cdn-icons-png.flaticon.com/512/10156/10156942.png" alt="Crystal" class="w-16 h-16 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(255,65,108,0.8)]">
        <h1 class="text-3xl font-bold tracking-widest">AI CRYSTA <span class="text-xs align-top bg-white text-black px-1 rounded">PRO</span></h1>
        <p class="text-gray-400 text-sm mt-2 font-light">Clarity from every corner of AI</p>
    </div>

    <div class="w-full max-w-2xl glass rounded-full p-1.5 flex items-center mb-12">
        <input type="text" placeholder="Search Anything..." class="bg-transparent border-none flex-1 px-5 outline-none text-white placeholder-gray-400">
        <button class="search-btn-gradient px-6 py-2 rounded-full font-semibold text-sm mr-2 shadow-lg">Search</button>
        <div class="flex gap-3 pr-4">
            <button class="opacity-70 hover:opacity-100">📷</button>
            <button class="opacity-70 hover:opacity-100">🎤</button>
        </div>
    </div>

    <p class="text-gray-400 text-xs mb-6 uppercase tracking-widest">AI Responses</p>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        
        <div class="glass rounded-3xl p-6 flex flex-col items-center text-center">
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg" class="w-10 h-10 mb-3 invert">
            <h3 class="font-semibold text-lg">ChatGPT</h3>
            <p class="text-gray-400 text-sm mt-2 mb-8">Response from ChatGPT</p>
            <div class="w-full border-t border-white/10 pt-4 flex justify-between items-center px-2">
                <div class="flex gap-4 opacity-60"><span>👍 0</span><span>👎</span></div>
                <div class="flex gap-4 text-xs font-medium uppercase tracking-tighter">
                    <span class="cursor-pointer">Save</span>
                    <span class="cursor-pointer">Share</span>
                </div>
            </div>
        </div>

        <div class="glass rounded-3xl p-6 flex flex-col items-center text-center">
            <img src="https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304fb62986444734.svg" class="w-10 h-10 mb-3">
            <h3 class="font-semibold text-lg">Gemini</h3>
            <p class="text-gray-400 text-sm mt-2 mb-8">Response from Gemini</p>
            <div class="w-full border-t border-white/10 pt-4 flex justify-between items-center px-2">
                <div class="flex gap-4 opacity-60"><span>👍</span><span>👎</span></div>
                <div class="flex gap-4 text-xs font-medium uppercase tracking-tighter">
                    <span class="cursor-pointer">Save</span>
                    <span class="cursor-pointer">Share</span>
                </div>
            </div>
        </div>

        <div class="glass rounded-3xl p-6 flex flex-col items-center text-center border-white/20">
            <img src="https://upload.wikimedia.org/wikipedia/commons/f/f7/Perplexity_AI_logo.png" class="w-10 h-10 mb-3 invert">
            <h3 class="font-semibold text-lg text-white">Perplexity</h3>
            <p class="text-gray-400 text-sm mt-2 mb-8">Response from Perplexity</p>
            <div class="w-full border-t border-white/10 pt-4 flex justify-between items-center px-2">
                <div class="flex gap-4 opacity-60"><span>👍</span><span>👎</span></div>
                <div class="flex gap-4 text-xs font-medium uppercase tracking-tighter">
                    <span class="cursor-pointer">Save</span>
                    <span class="cursor-pointer">Explore</span>
                </div>
            </div>
        </div>

    </div>

</body>
</html>

