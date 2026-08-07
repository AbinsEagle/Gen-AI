import React, { useState } from 'react';
import {
  Book, Brain, Target, Table, BarChart, Camera, Play, Lightbulb, User, Globe,
  Download, Settings, Layers, RefreshCcw, Mail, ChevronDown, ChevronUp,
  Bot, Smartphone, LayoutGrid, Eye, Gavel, FileText, Music, Speaker, Code,
  BoxSelect, BotMessageSquare, TextCursorInput, Cpu, ListChecks, MessageSquare, Notebook
} from 'lucide-react';

const Sliders = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/>
    <line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/>
    <line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/>
    <line x1="1" x2="7" y1="14" y2="14"/><line x1="9" x2="15" y1="8" y2="8"/>
    <line x1="17" x2="23" y1="16" y2="16"/>
  </svg>
);

const SectionCard = ({ title, icon: Icon, children }) => (
  <div className="bg-gray-50 p-5 rounded-lg shadow-inner mb-6 border border-gray-200">
    <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
      {Icon && <Icon size={24} className="mr-3 text-blue-600" />}{title}
    </h3>
    <div className="text-gray-700 leading-relaxed">{children}</div>
  </div>
);

const ExampleCard = ({ title, description, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white p-4 rounded-md shadow-sm mb-4 border border-gray-100">
      <h4 className="text-xl font-semibold text-gray-800 mb-2">{title}</h4>
      {description && <p className="text-gray-700 mb-3">{description}</p>}
      <button onClick={() => setOpen(!open)} className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center mb-2">
        {open ? <ChevronUp size={16} className="mr-1" /> : <ChevronDown size={16} className="mr-1" />}
        {open ? 'Hide Details' : 'Show Details'}
      </button>
      {open && <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-md prose prose-sm max-w-none">{children}</div>}
    </div>
  );
};

const HomeContent = () => (
  <div className="text-center py-10">
    <h2 className="text-4xl font-extrabold text-blue-800 mb-6">Welcome to the Generative AI Workshop Dashboard!</h2>
    <p className="text-lg text-gray-700 mb-4">Explore key concepts and applications of Prompt Engineering and Generative AI Tools.</p>
    <p className="text-md text-gray-600">Use the navigation menu on the left to learn more.</p>
    <div className="mt-8 flex justify-center space-x-4">
      <div className="flex items-center p-3 bg-blue-50 rounded-lg shadow-sm">
        <Lightbulb size={24} className="text-blue-500 mr-2" />
        <span className="text-blue-700 font-medium">Learn Key Concepts</span>
      </div>
      <div className="flex items-center p-3 bg-indigo-50 rounded-lg shadow-sm">
        <Play size={24} className="text-indigo-500 mr-2" />
        <span className="text-indigo-700 font-medium">Explore Applications</span>
      </div>
    </div>
  </div>
);

const ResourceGroupDetailContent = ({ group }) => (
  <>
    <h3 className="text-2xl font-bold text-gray-800 mb-4">{group.title}</h3>
    <ul>
      {group.links.map((link, i) => (
        <li key={i} className="mb-3 p-3 bg-gray-50 rounded-md shadow-sm border border-gray-100 flex items-center">
          {link.icon && <link.icon size={20} className="mr-3 text-blue-500 flex-shrink-0" />}
          <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900 font-medium text-lg break-all">{link.text}</a>
        </li>
      ))}
    </ul>
  </>
);

const HubGrid = ({ items, bgColor }) => {
  const [expanded, setExpanded] = useState(null);
  const toggle = (key) => setExpanded(expanded === key ? null : key);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.flatMap(item => {
        const cards = [
          <button key={item.key} onClick={() => toggle(item.key)}
            className={`flex flex-col items-center justify-center p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 group w-full ${bgColor}`}>
            {item.icon && <item.icon size={48} className="text-blue-600 group-hover:text-blue-800 mb-3" />}
            <span className="text-lg font-semibold text-gray-800 group-hover:text-blue-900 text-center">{item.text || item.title}</span>
          </button>
        ];
        if (expanded === item.key) cards.push(
          <div key={`${item.key}-exp`} className="col-span-full mt-4 p-5 bg-white rounded-lg shadow-inner border border-blue-100">{item.component}</div>
        );
        return cards;
      })}
    </div>
  );
};

const callGemini = async (prompt) => {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] })
  });
  const r = await res.json();
  return r.candidates?.[0]?.content?.parts?.[0]?.text || '';
};

const PromptEngineeringContent = () => {
  const [situation, setSituation] = useState('');
  const [song, setSong] = useState(null);
  const [loading, setLoading] = useState(false);
  const generate = async () => {
    setLoading(true); setSong(null);
    try {
      const text = await callGemini(`As Javed Akhtar, write a song about separation of two lovers.\nSituation:\n${situation || 'A lover stands in fading twilight, watching their beloved disappear into growing darkness.'}`);
      setSong(text.replace(/\n/g, '<br/>'));
    } catch (e) { setSong(`Error: ${e.message}`); }
    setLoading(false);
  };
  return (
    <>
      <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center"><Settings size={24} className="mr-3 text-blue-600" />Prompt Engineering: Role Play</h3>
      <p className="mb-4">Explore prompt engineering through role-playing scenarios.</p>
      <ExampleCard title="Example: Javed Akhtar - Poet">
        <p><strong>Role:</strong> Javed Akhtar, legendary poet and lyricist.</p>
        <p><strong>Task:</strong> Write a song about two lovers separating.</p>
        <label className="block font-medium text-gray-700 mt-4 mb-2">Enter a custom situation or use the default:</label>
        <textarea className="w-full p-2 border border-gray-300 rounded-md" rows="4" placeholder="Describe a situation..." value={situation} onChange={e => setSituation(e.target.value)} />
        <button onClick={generate} disabled={loading} className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 disabled:opacity-50">
          {loading ? 'Generating...' : 'Generate Song ✨'}
        </button>
        {song && <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md"><strong className="text-green-800">Generated Song:</strong><div className="mt-2" dangerouslySetInnerHTML={{ __html: song }} /></div>}
      </ExampleCard>
    </>
  );
};

const SimpleConceptContent = ({ icon: Icon, title, body, analogy }) => (
  <>
    <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center"><Icon size={24} className="mr-3 text-blue-600" />{title}</h3>
    <p className="mb-4">{body}</p>
    {analogy && <p className="italic text-gray-600"><strong>Analogy:</strong> {analogy}</p>}
  </>
);

const GenAIVsAgenticAIContent = () => (
  <>
    <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center"><Gavel size={24} className="mr-3 text-blue-600" />GenAI vs Agentic AI</h3>
    <div className="overflow-x-auto bg-white rounded-md shadow-sm border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase">Generative AI</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-red-700 uppercase">Agentic AI</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {[
            ['Nature', 'Reactive, prompt-based', 'Proactive, goal-seeking'],
            ['Interaction', 'Single or multi-turn Q&A', 'Autonomous task execution'],
            ['Tools', 'Generates text/images', 'Uses external tools & APIs'],
            ['Memory', 'Context window only', 'Persistent memory & state'],
          ].map(([cat, gen, age]) => (
            <tr key={cat}>
              <td className="px-6 py-4 text-sm font-medium text-gray-900">{cat}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{gen}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
);

const OutputStructuringContent = () => {
  const defaultText = `Our top product is the "Quantum Laptop (PROD-QL-01)", an electronics item priced at $1999.99 with 32GB RAM and 2TB SSD, currently in stock. We also sell a "Photon Mouse (PROD-PM-02)", an accessory for $75.50, also available. Lastly, the "Gravity Keyboard (PROD-GK-03)" costs $120.00 but is out of stock.`;
  const defaultSchema = { type: "ARRAY", items: { type: "OBJECT", properties: { product_name: { type: "STRING" }, product_id: { type: "STRING" }, category: { type: "STRING" }, price: { type: "NUMBER" }, in_stock: { type: "BOOLEAN" } }, required: ["product_name", "product_id", "category", "price", "in_stock"] } };
  const [text, setText] = useState(defaultText);
  const [schema, setSchema] = useState(JSON.stringify(defaultSchema, null, 2));
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const run = async () => {
    setLoading(true); setOutput(null); setError(null);
    let parsed;
    try { parsed = JSON.parse(schema); } catch { setError('Invalid JSON schema.'); setLoading(false); return; }
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: `Extract product info from:\n"""\n${text}\n"""` }] }], generationConfig: { responseMimeType: 'application/json', responseSchema: parsed } })
      });
      const r = await res.json();
      if (r.candidates?.[0]) setOutput(JSON.stringify(JSON.parse(r.candidates[0].content.parts[0].text), null, 2));
      else setError('Empty response.');
    } catch (e) { setError(`Error: ${e.message}`); }
    setLoading(false);
  };

  return (
    <>
      <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center"><Table size={24} className="mr-3 text-blue-600" />Output Structuring</h3>
      <p className="mb-4">Guide the AI to present information in a specific, organized JSON format.</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-gray-700 mb-2">1. Unstructured Text</label>
          <textarea className="w-full p-2 border border-gray-300 rounded-md" rows="8" value={text} onChange={e => setText(e.target.value)} />
        </div>
        <div>
          <label className="block font-medium text-gray-700 mb-2">2. JSON Schema</label>
          <textarea className="w-full p-2 border border-gray-300 rounded-md font-mono text-sm" rows="8" value={schema} onChange={e => setSchema(e.target.value)} />
        </div>
      </div>
      <button onClick={run} disabled={loading} className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 disabled:opacity-50">{loading ? 'Structuring...' : 'Structure Data ✨'}</button>
      {error && <div className="mt-4 p-4 bg-red-100 border border-red-300 text-red-800 rounded-md">{error}</div>}
      {output && <div className="mt-4"><p className="font-semibold text-green-800 mb-2">3. Structured JSON:</p><div className="bg-gray-800 text-white p-4 rounded-md font-mono text-sm overflow-x-auto"><pre>{output}</pre></div></div>}
    </>
  );
};

const ImageGenerationContent = () => {
  const [prompt, setPrompt] = useState('A heartwarming Pixar-style digital painting of a sunny village by the hills.');
  const [img, setImg] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generate = async () => {
    setLoading(true); setImg(null); setError(null);
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ instances: [{ prompt }], parameters: { sampleCount: 1 } })
      });
      const r = await res.json();
      if (r.predictions?.[0]?.bytesBase64Encoded) setImg(`data:image/png;base64,${r.predictions[0].bytesBase64Encoded}`);
      else setError('Failed to generate image.');
    } catch (e) { setError(`Error: ${e.message}`); }
    setLoading(false);
  };

  return (
    <>
      <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center"><Camera size={24} className="mr-3 text-blue-600" />Image Generation</h3>
      <p className="mb-4">Generate diverse images from text descriptions.</p>
      <textarea className="w-full p-2 border border-gray-300 rounded-md" rows="3" value={prompt} onChange={e => setPrompt(e.target.value)} />
      <button onClick={generate} disabled={loading} className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 disabled:opacity-50">{loading ? 'Generating...' : 'Generate Image ✨'}</button>
      {error && <div className="mt-4 p-4 bg-red-100 border border-red-300 text-red-800 rounded-md">{error}</div>}
      {img && <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md"><img src={img} alt="AI generated" className="rounded-lg shadow-lg w-full max-w-lg mx-auto" /></div>}
    </>
  );
};

const CodeGenerationContent = () => {
  const [prompt, setPrompt] = useState('Write a Python function fibonacci(n) that returns the nth Fibonacci number. Include comments.');
  const [code, setCode] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generate = async () => {
    setLoading(true); setCode(null); setError(null);
    try {
      const text = await callGemini(`Generate only the code, no explanation. Request: ${prompt}`);
      const m = text.match(/```(?:\w+\n)?([\s\S]*?)```/);
      setCode(m ? m[1].trim() : text.trim());
    } catch (e) { setError(`Error: ${e.message}`); }
    setLoading(false);
  };

  return (
    <>
      <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center"><Code size={24} className="mr-3 text-blue-600" />Code Generation</h3>
      <p className="mb-4">Generate code snippets from natural language descriptions.</p>
      <textarea className="w-full p-2 border border-gray-300 rounded-md font-mono text-sm" rows="3" value={prompt} onChange={e => setPrompt(e.target.value)} />
      <button onClick={generate} disabled={loading} className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 disabled:opacity-50">{loading ? 'Generating...' : 'Generate Code ✨'}</button>
      {error && <div className="mt-4 p-4 bg-red-100 border border-red-300 text-red-800 rounded-md">{error}</div>}
      {code && <div className="mt-4 bg-gray-800 text-white p-4 rounded-md font-mono text-sm overflow-x-auto"><pre>{code}</pre></div>}
    </>
  );
};

const ContentCreationContent = () => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const generate = async () => {
    setLoading(true); setContent('');
    try {
      const text = await callGemini("Write a professional blog post about 'Improving Employee Productivity with Generative AI'.");
      setContent(text.replace(/\n/g, '<br/>'));
    } catch (e) { setContent(`Error: ${e.message}`); }
    setLoading(false);
  };
  return (
    <>
      <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center"><FileText size={24} className="mr-3 text-blue-600" />Content Creation (Blog Post)</h3>
      <p className="mb-4">Generative AI can draft outlines to full articles.</p>
      <ExampleCard title="Blog Post: Improving Employee Productivity with Generative AI" description="Click Show Details, then generate.">
        <button onClick={generate} disabled={loading} className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 disabled:opacity-50">{loading ? 'Generating...' : 'Generate Blog Post ✨'}</button>
        {content && <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md"><div dangerouslySetInnerHTML={{ __html: content }} /></div>}
      </ExampleCard>
    </>
  );
};

const SimpleToolContent = ({ icon: Icon, title, text, links }) => (
  <>
    <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center"><Icon size={24} className="mr-3 text-blue-600" />{title}</h3>
    <p className="mb-4">{text}</p>
    {links && <ul className="mt-2">{links.map((l, i) => <li key={i} className="mb-2 flex items-center"><l.icon size={18} className="mr-2 text-blue-500" /><a href={l.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">{l.text}</a></li>)}</ul>}
  </>
);

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [openDropdown, setOpenDropdown] = useState(null);
  const toggleDropdown = (name) => setOpenDropdown(openDropdown === name ? null : name);

  const keyConceptsItems = [
    { text: 'Prompt Engineering', key: 'promptEngineering', icon: Settings, component: <PromptEngineeringContent /> },
    { text: 'Pre-training', key: 'preTraining', icon: Cpu, component: <SimpleConceptContent icon={Cpu} title="Pre-training" body="Pre-training is the foundational phase where an LLM learns from a massive, diverse dataset of text and code in an unsupervised manner. A key data source is Common Crawl — petabytes of public web data." analogy="Like sending a student to read every book in the world's largest library." /> },
    { text: 'Fine-tuning', key: 'fineTuning', icon: Target, component: <SimpleConceptContent icon={Target} title="Fine-tuning" body="Fine-tuning takes a pre-trained model and trains it further on a smaller, domain-specific dataset to specialize it for a particular task such as medical Q&A or legal document review." analogy="If pre-training is reading the whole library, fine-tuning is enrolling that student in medical school." /> },
    { text: 'Instruction-tuning', key: 'instructionTuning', icon: ListChecks, component: <SimpleConceptContent icon={ListChecks} title="Instruction-tuning" body="Instruction-tuning teaches a model to follow human instructions by training on instruction-output pairs. This aligns the model to be helpful, harmless, and honest in conversational contexts." analogy="Teaching the specialist doctor a good bedside manner — listening and responding clearly." /> },
    { text: 'Retrieval Augmented Generation', key: 'rag', icon: Layers, component: <SimpleConceptContent icon={Layers} title="Retrieval Augmented Generation (RAG)" body="RAG allows models to retrieve information from a given set of documents before generating a response, ensuring factual, grounded answers that can cite sources." /> },
    { text: 'Chain of Thoughts', key: 'chainOfThoughts', icon: RefreshCcw, component: <SimpleConceptContent icon={RefreshCcw} title="Chain of Thoughts" body="Chain of Thoughts prompting guides the AI to break down complex problems into intermediate reasoning steps before arriving at a final answer, improving accuracy and transparency." /> },
    { text: 'One Shot Learning', key: 'oneShotLearning', icon: Target, component: <SimpleConceptContent icon={Target} title="One Shot Learning" body="One Shot Learning allows an AI model to recognize a new category or pattern from just one example, rather than requiring large datasets." /> },
    { text: 'Few Shot Learning', key: 'fewShotLearning', icon: Target, component: <SimpleConceptContent icon={Target} title="Few Shot Learning" body="Few Shot Learning trains a model on a small number of examples per class (more than one, but very few), enabling it to generalize effectively to new, unseen instances." /> },
    { text: 'Zero Shot Learning', key: 'zeroShotLearning', icon: Eye, component: <SimpleConceptContent icon={Eye} title="Zero Shot Learning" body="Zero Shot Learning enables an AI model to perform tasks on categories it has never seen during training, relying on its understanding of the task description and semantic relationships." /> },
    { text: 'Multi-Turn Prompting', key: 'multiTurnPrompting', icon: MessageSquare, component: <SimpleConceptContent icon={MessageSquare} title="Multi-Turn Prompting" body="Multi-Turn Prompting involves a continuous dialogue where responses build upon previous interactions, allowing complex tasks to be broken down and refined iteratively." /> },
    { text: 'Flipped Interaction', key: 'flippedInteraction', icon: Smartphone, component: <SimpleConceptContent icon={Smartphone} title="Flipped Interaction" body="Flipped Interaction is where the AI takes the initiative — asking clarifying questions, seeking more context, or guiding the user through a process to achieve a more precise outcome." /> },
    { text: 'Context Window', key: 'contextWindow', icon: BoxSelect, component: <SimpleConceptContent icon={BoxSelect} title="Context Window" body="The Context Window is the amount of text (tokens) an AI model can consider at one time — including both the input prompt and prior conversation turns." /> },
    { text: 'Parameters', key: 'parameters', icon: Sliders, component: <SimpleConceptContent icon={Sliders} title="Parameters" body="Parameters like temperature, top-p, and max tokens control the AI output's creativity, diversity, and length. Temperature controls randomness; top-p controls nucleus sampling." /> },
    { text: 'GenAI vs Agentic AI', key: 'genAIVsAgenticAI', icon: Gavel, component: <GenAIVsAgenticAIContent /> },
  ];

  const appToolsItems = [
    { text: 'Output Structuring', key: 'outputStructuring', icon: Table, component: <OutputStructuringContent /> },
    { text: 'Data Analysis & Visualization', key: 'dataAnalysis', icon: BarChart, component: <SimpleToolContent icon={BarChart} title="Data Analysis & Visualization" text="Explore how AI can assist in analyzing data and generating visualizations from various datasets." links={[{ url: 'https://www.quadratichq.com/', text: 'QuadraticHQ (AI Spreadsheet)', icon: Table }]} /> },
    { text: 'Image Generation', key: 'imageGeneration', icon: Camera, component: <ImageGenerationContent /> },
    { text: 'AI Art Generation', key: 'aiArtGeneration', icon: Camera, component: <SimpleToolContent icon={Camera} title="AI Art Generation" text="AI Art Generation allows you to create unique visual artworks from textual descriptions using tools like Illuminarty." links={[{ url: 'https://illuminarty.ai/en/', text: 'Illuminarty', icon: Camera }]} /> },
    { text: 'Creating Animation', key: 'creatingAnimation', icon: Play, component: <SimpleToolContent icon={Play} title="Creating Animation" text="AI tools can generate animation scripts and short video clips from text prompts, simplifying the animation process." links={[{ url: 'https://app.klingai.com/', text: 'KlingAI', icon: Play }, { url: 'https://app.pixverse.ai/onboard', text: 'PixverseAI', icon: Play }]} /> },
    { text: 'Text to Video Prompts', key: 'textToVideo', icon: Play, component: <SimpleToolContent icon={Play} title="Text to Video Prompts" text="AI models can generate video content directly from textual prompts." links={[{ url: 'https://app.klingai.com/', text: 'KlingAI', icon: Play }, { url: 'https://app.pixverse.ai/onboard', text: 'PixverseAI', icon: Play }]} /> },
    { text: 'Creating Avatar', key: 'creatingAvatar', icon: User, component: <SimpleToolContent icon={User} title="Creating Avatar" text="Tools like Heygen and ELAI allow for the creation of realistic or stylized avatars." links={[{ url: 'https://app.heygen.com/avatars', text: 'Heygen', icon: User }, { url: 'https://app.elai.io/', text: 'ELAI', icon: User }]} /> },
    { text: 'Text To Speech', key: 'textToSpeech', icon: Speaker, component: <SimpleToolContent icon={Speaker} title="Text To Speech" text="Text-to-Speech (TTS) technology converts written text into spoken words with natural-sounding voices." links={[{ url: 'https://elevenlabs.io/', text: 'ElevenLabs', icon: Speaker }, { url: 'https://vapi.ai/', text: 'Vapi (Voice AI)', icon: Speaker }]} /> },
    { text: 'Music Generation', key: 'musicGeneration', icon: Music, component: <SimpleToolContent icon={Music} title="Music Generation" text="AI can compose original music based on textual descriptions of style, mood, and instruments." links={[{ url: 'https://suno.com/', text: 'Suno', icon: Music }]} /> },
    { text: 'Content Creation (Blog Post)', key: 'contentCreation', icon: FileText, component: <ContentCreationContent /> },
    { text: 'Code Generation', key: 'codeGeneration', icon: Code, component: <CodeGenerationContent /> },
    { text: 'Outlook Email Automation', key: 'outlookAutomation', icon: Mail, component: <SimpleToolContent icon={Mail} title="Outlook Email Automation" text="Automate email responses and tasks using AI agents integrated with Microsoft Outlook." links={[{ url: 'https://copilotstudio.microsoft.com/', text: 'Copilot Studio', icon: Bot }]} /> },
    { text: 'Browser Automation', key: 'browserAutomation', icon: Bot, component: <SimpleToolContent icon={Bot} title="Browser Automation" text="Automate repetitive tasks on web browsers, such as filling out forms and scraping data." /> },
    { text: 'WhatsApp Chat Automation', key: 'whatsappChatAutomation', icon: Smartphone, component: <SimpleToolContent icon={Smartphone} title="WhatsApp Chat Automation" text="Automate WhatsApp notifications and messages by integrating AI." links={[{ url: 'https://zapier.com/', text: 'Zapier', icon: Smartphone }, { url: 'https://www.boatpress.com/', text: 'Boatpress', icon: Smartphone }]} /> },
    { text: 'Diagrams & Graphics Prompts', key: 'diagramGraphicsPrompts', icon: LayoutGrid, component: <SimpleToolContent icon={LayoutGrid} title="Diagrams & Graphics Prompts" text="AI can generate various business and technical diagrams from text prompts." links={[{ url: 'https://gamma.app/create/generate', text: 'Gamma AI', icon: LayoutGrid }]} /> },
    { text: 'API/Tool Integration', key: 'apiToolIntegration', icon: BotMessageSquare, component: <SimpleToolContent icon={BotMessageSquare} title="API/Tool Integration" text="Generative AI models can be integrated with external APIs and tools to extend their capabilities beyond text generation." /> },
  ];

  const resourceGroups = [
    { title: 'Learning & Research Platforms', key: 'learning', icon: Notebook, component: <ResourceGroupDetailContent group={{ title: 'Learning & Research Platforms', links: [{ text: 'Common Crawl', url: 'https://commoncrawl.org/', icon: Globe }, { text: 'Google Notebook LM', url: 'https://notebooklm.google.com/', icon: Notebook }, { text: 'Prompt Engineering Course (PDF)', url: 'https://www.cse.iitd.ac.in/~mausam/courses/col772/spring2023/lectures/22-promptengg.pdf', icon: FileText }, { text: 'Claude Desktop', url: 'https://claude.ai/download', icon: Download }, { text: 'Semantic Scholar AI', url: 'https://www.semanticscholar.org/', icon: FileText }] }} /> },
    { title: 'Creative AI & Multimedia', key: 'creative', icon: Camera, component: <ResourceGroupDetailContent group={{ title: 'Creative AI & Multimedia', links: [{ text: 'Illuminarty (AI Art)', url: 'https://illuminarty.ai/en/', icon: Camera }, { text: 'KlingAI (Text to Video)', url: 'https://app.klingai.com/', icon: Play }, { text: 'PixverseAI (Text to Video)', url: 'https://app.pixverse.ai/onboard', icon: Play }, { text: 'Heygen (Avatars)', url: 'https://app.heygen.com/avatars', icon: User }, { text: 'ELAI (Avatars)', url: 'https://app.elai.io/', icon: User }, { text: 'Perchance AI', url: 'https://perchance.org/', icon: Play }] }} /> },
    { title: 'Audio & Music Generation', key: 'audio', icon: Music, component: <ResourceGroupDetailContent group={{ title: 'Audio & Music Generation', links: [{ text: 'ElevenLabs (Text to Speech)', url: 'https://elevenlabs.io/', icon: Speaker }, { text: 'Suno (Music Generation)', url: 'https://suno.com/', icon: Music }, { text: 'Vapi (Voice AI)', url: 'https://vapi.ai/', icon: Speaker }] }} /> },
    { title: 'Automation & Integration', key: 'automation', icon: Bot, component: <ResourceGroupDetailContent group={{ title: 'Automation & Integration', links: [{ text: 'Copilot Studio (Outlook Email)', url: 'https://copilotstudio.microsoft.com/', icon: Bot }, { text: 'Zapier (WhatsApp Automation)', url: 'https://zapier.com/', icon: Smartphone }, { text: 'Boatpress (WhatsApp Automation)', url: 'https://www.boatpress.com/', icon: Smartphone }] }} /> },
    { title: 'Data & Spreadsheet Tools', key: 'data', icon: Table, component: <ResourceGroupDetailContent group={{ title: 'Data & Spreadsheet Tools', links: [{ text: 'QuadraticHQ (AI Spreadsheet)', url: 'https://www.quadratichq.com/', icon: Table }] }} /> },
    { title: 'AI Detection & Verification', key: 'detection', icon: Eye, component: <ResourceGroupDetailContent group={{ title: 'AI Detection & Verification', links: [{ text: 'Illuminarty (AI Image Detection)', url: 'https://illuminarty.ai/en/', icon: Eye }, { text: 'Hive Moderation', url: 'https://thehive.ai/solutions/ai-content-detection/', icon: Eye }, { text: 'AI or Not', url: 'https://www.aiornot.com/', icon: Eye }, { text: 'FakeCatcher (Intel)', url: 'https://www.intel.com/content/www/us/en/newsroom/news/intel-fakecatcher-deepfake-detection.html', icon: Eye }] }} /> },
    { title: 'AI Text Detection', key: 'textdetect', icon: TextCursorInput, component: <ResourceGroupDetailContent group={{ title: 'AI Text Detection', links: [{ text: 'GPTZero', url: 'https://gptzero.me/', icon: TextCursorInput }, { text: 'ZeroGPT', url: 'https://www.zerogpt.com/', icon: TextCursorInput }, { text: 'Sapling AI Detector', url: 'https://sapling.ai/ai-content-detector/', icon: TextCursorInput }, { text: 'CopyLeaks', url: 'https://copyleaks.com/features/ai-content-detector/', icon: TextCursorInput }, { text: 'Writer.com Detector', url: 'https://writer.com/ai-content-detector/', icon: TextCursorInput }] }} /> },
    { title: 'Write with AI', key: 'write', icon: TextCursorInput, component: <ResourceGroupDetailContent group={{ title: 'Write with AI', links: [{ text: 'Napkin AI', url: 'https://www.napkin.ai/', icon: TextCursorInput }, { text: 'Notion AI', url: 'https://www.notion.so/product/ai', icon: TextCursorInput }, { text: 'Hailuo AI', url: 'https://hailuo.ai/', icon: TextCursorInput }, { text: 'Scribbr AI', url: 'https://www.scribbr.com/ai-tools/', icon: TextCursorInput }] }} /> },
    { title: 'Design with AI', key: 'design', icon: LayoutGrid, component: <ResourceGroupDetailContent group={{ title: 'Design with AI', links: [{ text: 'Gamma AI', url: 'https://gamma.app/create/generate', icon: LayoutGrid }] }} /> },
  ];

  const navItems = [
    {
      name: 'About the Workshop', key: 'about', icon: User, isDropdown: true, children: [
        { text: 'Dr. Avinash Kumar Singh', url: 'https://www.linkedin.com/in/dr-avinash-kumar-singh-2a570a31/', icon: User },
        { text: 'Abins Michael', url: 'https://www.linkedin.com/in/abinsmichael/', icon: User },
        { text: 'Robaita', url: 'https://robaita.com/', icon: Globe },
      ]
    },
    { name: 'Key Concepts', key: 'keyConcepts', icon: Brain, isDropdown: false },
    { name: 'Applications & Tools', key: 'applicationsTools', icon: Play, isDropdown: false },
    { name: 'Resources', key: 'resources', icon: Book, isDropdown: false },
  ];

  const renderContent = () => {
    if (activeSection === 'home') return <HomeContent />;
    if (activeSection === 'keyConcepts') return (
      <SectionCard title="Key Concepts" icon={Brain}>
        <p className="mb-6">Fundamental concepts of Generative AI and Prompt Engineering. Click to expand.</p>
        <HubGrid items={keyConceptsItems} bgColor="bg-gray-50" />
      </SectionCard>
    );
    if (activeSection === 'applicationsTools') return (
      <SectionCard title="Applications & Tools" icon={Play}>
        <p className="mb-6">Explore Generative AI applications across domains. Click a category to expand.</p>
        <HubGrid items={appToolsItems} bgColor="bg-gray-100" />
      </SectionCard>
    );
    if (activeSection === 'resources') return (
      <SectionCard title="Resources" icon={Book}>
        <p className="mb-6">Curated platforms, tools, and materials for Generative AI. Click a card to expand.</p>
        <HubGrid items={resourceGroups} bgColor="bg-gray-200" />
      </SectionCard>
    );
    return <HomeContent />;
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 shadow-lg sticky top-0 z-50 rounded-b-lg">
        <h1 className="text-3xl font-bold text-center">Generative AI Workshop: Prompt Engineering & Tools</h1>
        <p className="text-md text-center mt-1">Facilitator: Dr. Avinash Kumar Singh, Founder, Robaita</p>
        <p className="text-md text-center">Visualizer: Abins Michael, Aspiring vibe coder.</p>
      </header>
      <div className="flex flex-col md:flex-row mt-4 px-4 pb-8">
        <aside className="w-full md:w-64 bg-gradient-to-b from-white to-gray-50 p-4 rounded-lg shadow-md mb-4 md:mb-0 md:mr-4 h-fit">
          <h2 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-2">Dashboard Menu</h2>
          <nav>
            <ul>
              {navItems.map(item => (
                <li key={item.key} className="mb-2">
                  {!item.isDropdown ? (
                    <button onClick={() => setActiveSection(item.key)}
                      className={`w-full text-left p-2 rounded-md transition-all duration-300 flex items-center ${activeSection === item.key ? 'bg-blue-600 text-white font-semibold shadow' : 'hover:bg-blue-100 hover:text-blue-800 text-gray-700'}`}>
                      {item.icon && <item.icon size={18} className="mr-2" />}{item.name}
                    </button>
                  ) : (
                    <div>
                      <button onClick={() => toggleDropdown(item.key)}
                        className={`w-full text-left p-2 rounded-md transition-all duration-300 flex items-center justify-between ${openDropdown === item.key ? 'bg-blue-100 text-blue-800 font-semibold' : 'hover:bg-blue-100 hover:text-blue-800 text-gray-700'}`}>
                        <span className="flex items-center">{item.icon && <item.icon size={18} className="mr-2" />}{item.name}</span>
                        <ChevronDown size={16} className={`transform transition-transform duration-300 ${openDropdown === item.key ? 'rotate-180' : ''}`} />
                      </button>
                      {openDropdown === item.key && (
                        <ul className="ml-4 mt-1 border-l border-gray-200">
                          {item.children.map(child => (
                            <li key={child.url} className="mb-1">
                              <a href={child.url} target="_blank" rel="noopener noreferrer"
                                className="w-full text-left p-2 rounded-md flex items-center hover:bg-blue-50 text-gray-600">
                                {child.icon && <child.icon size={16} className="mr-2" />}{child.text}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <main className="flex-1 bg-white p-6 rounded-lg shadow-md">{renderContent()}</main>
      </div>
    </div>
  );
}

export default App;
