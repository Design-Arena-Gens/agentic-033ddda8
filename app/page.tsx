'use client';

import { useState } from 'react';

interface Story {
  id: number;
  title: string;
  emoji: string;
  content: string;
  moral: string;
}

const initialStories: Story[] = [
  {
    id: 1,
    title: 'छोटे पक्षी की हिम्मत',
    emoji: '🐥',
    content: `एक घने जंगल में एक छोटा-सा तोता रहता था — नाम था मिट्ठू। मिट्ठू बहुत प्यारा था, लेकिन उसे एक बड़ी समस्या थी — उसे उड़ने से डर लगता था।

हर दिन वह देखता कि उसके दोस्त – कोयल, मैना और गौरैया – आकाश में उड़ते हैं, पेड़ों पर बैठते हैं, और मीठे-मीठे गीत गाते हैं। मिट्ठू मन ही मन सोचता, "काश! मैं भी उड़ पाता…"

उसकी माँ रोज़ कहती, "बेटा, जब तक तुम कोशिश नहीं करोगे, तब तक तुम्हें डर लगता रहेगा।" लेकिन मिट्ठू डरता ही रहता।

एक दिन जंगल में भयंकर तूफ़ान आया 🌧️ तेज़ हवा चली, पेड़ हिलने लगे, और मिट्ठू का घोंसला गिरने वाला था!

माँ बोली — "मिट्ठू! अपने पंख फैलाओ और उड़ो!"

मिट्ठू बहुत डर गया, पर उसने आँखें बंद कीं, और ज़ोर से अपने छोटे पंख फैलाए।

और क्या हुआ? वह सच में उड़ गया! 🕊️

धीरे-धीरे वह ऊपर गया, हवा में संतुलन बनाया, और अपने दोस्तों के पास जा पहुँचा। अब मिट्ठू को डर नहीं, गर्व महसूस हो रहा था।`,
    moral: '💡 सीख: अगर हम कोशिश करें, तो कोई डर बड़ा नहीं होता। हिम्मत ही हमें ऊँचाई तक पहुँचाती है। 🌈'
  },
  {
    id: 2,
    title: 'ईमानदार लकड़हारा',
    emoji: '🪓',
    content: `एक गाँव में एक गरीब लकड़हारा रहता था। वह रोज़ जंगल जाकर लकड़ियाँ काटता और बेचकर अपना गुज़ारा करता था।

एक दिन वह नदी के किनारे पेड़ काट रहा था, तभी उसकी कुल्हाड़ी गहरे पानी में गिर गई। वह बहुत दुखी हो गया क्योंकि वह कुल्हाड़ी ही उसकी कमाई का ज़रिया थी।

अचानक नदी से एक देवता प्रकट हुए। उन्होंने पूछा, "क्या हुआ, क्यों रो रहे हो?"

लकड़हारे ने अपनी समस्या बताई। देवता पानी में गायब हो गए और एक सोने की कुल्हाड़ी लेकर आए। "क्या यह तुम्हारी है?"

लकड़हारे ने कहा, "नहीं श्रीमान, मेरी तो लोहे की कुल्हाड़ी थी।"

देवता फिर गए और चाँदी की कुल्हाड़ी लेकर आए। लकड़हारे ने फिर मना कर दिया।

तीसरी बार देवता उसकी असली लोहे की कुल्हाड़ी लेकर आए। लकड़हारा खुशी से बोला, "हाँ, यही मेरी कुल्हाड़ी है!"

देवता उसकी ईमानदारी से बहुत प्रभावित हुए और उसे तीनों कुल्हाड़ियाँ इनाम में दे दीं।`,
    moral: '💡 सीख: ईमानदारी हमेशा फल देती है। सच्चाई ही सबसे बड़ा धन है। ✨'
  },
  {
    id: 3,
    title: 'खरगोश और कछुआ',
    emoji: '🐰',
    content: `एक बार एक तेज़ खरगोश और एक धीमा कछुआ थे। खरगोश हमेशा अपनी रफ़्तार पर घमंड करता था।

एक दिन खरगोश ने कछुए का मज़ाक उड़ाया, "तुम इतने धीमे हो! तुम कभी किसी से दौड़ नहीं जीत सकते!"

कछुआ शांति से बोला, "क्यों न हम दोनों दौड़ लगाएँ?"

खरगोश हँस पड़ा और मान गया। दौड़ शुरू हुई। खरगोश बहुत तेज़ी से आगे निकल गया। आधे रास्ते में उसने सोचा, "कछुआ तो बहुत पीछे है, मैं थोड़ा आराम कर लूँ।"

वह एक पेड़ के नीचे सो गया। इधर कछुआ धीरे-धीरे, लेकिन लगातार चलता रहा।

जब खरगोश की नींद खुली, तो उसने देखा कि कछुआ फिनिश लाइन के पास पहुँच गया है! खरगोश भागा, लेकिन बहुत देर हो चुकी थी।

कछुआ दौड़ जीत गया! 🏆`,
    moral: '💡 सीख: धीमी और लगातार मेहनत तेज़ी और घमंड को हरा देती है। निरंतरता ही सफलता की कुंजी है। 🎯'
  },
  {
    id: 4,
    title: 'चींटी और टिड्डा',
    emoji: '🐜',
    content: `गर्मियों के दिन थे। एक मेहनती चींटी पूरे दिन अनाज इकट्ठा करती और अपने घर में जमा करती थी।

उसी पेड़ पर एक टिड्डा रहता था। वह पूरे दिन गाना गाता और मौज-मस्ती करता रहता।

एक दिन टिड्डे ने चींटी से पूछा, "तुम इतनी मेहनत क्यों करती हो? आओ, मेरे साथ गाना गाओ और नाचो!"

चींटी ने कहा, "मुझे सर्दियों के लिए खाना इकट्ठा करना है। तुम्हें भी करना चाहिए।"

टिड्डा हँसा, "अभी तो बहुत समय है! मैं मौज करूँगा।"

जल्द ही सर्दियाँ आ गईं। बर्फ़ गिरने लगी और खाना मिलना मुश्किल हो गया।

चींटी अपने गर्म घर में थी, उसके पास ढेर सारा अनाज था। लेकिन टिड्डा भूखा और ठंड से काँप रहा था।

टिड्डा चींटी के पास गया और माफ़ी माँगी। दयालु चींटी ने उसे खाना दिया और कहा, "आगे से समय रहते मेहनत करना।"`,
    moral: '💡 सीख: आज की मेहनत कल का सुख है। समय रहते तैयारी करनी चाहिए। 🌟'
  },
  {
    id: 5,
    title: 'प्यासा कौआ',
    emoji: '🐦',
    content: `गर्मी के दिन थे। एक कौआ बहुत प्यासा था। वह पानी की तलाश में इधर-उधर उड़ रहा था।

आखिरकार उसे एक मटका दिखाई दिया। वह खुशी से उड़कर गया, लेकिन मटके में पानी बहुत कम था और नीचे था।

उसकी चोंच पानी तक नहीं पहुँच पा रही थी। कौआ बहुत निराश हो गया।

फिर उसने इधर-उधर देखा और पास में छोटे-छोटे पत्थर देखे। उसे एक तरकीब सूझी!

उसने एक-एक करके पत्थर उठाए और मटके में डालने लगा। धीरे-धीरे पानी ऊपर आने लगा।

आखिरकार पानी इतना ऊपर आ गया कि कौआ आराम से पानी पी सका! 💧

कौआ खुश होकर उड़ गया।`,
    moral: '💡 सीख: मुश्किल समय में हार नहीं माननी चाहिए। अक्लमंदी से हर समस्या का हल मिलता है। 🧠'
  }
];

export default function Home() {
  const [stories, setStories] = useState<Story[]>(initialStories);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStory, setNewStory] = useState({
    title: '',
    emoji: '',
    content: '',
    moral: ''
  });

  const handleAddStory = (e: React.FormEvent) => {
    e.preventDefault();
    const story: Story = {
      id: stories.length + 1,
      ...newStory
    };
    setStories([...stories, story]);
    setShowAddForm(false);
    setNewStory({ title: '', emoji: '', content: '', moral: '' });
  };

  return (
    <div className="container">
      <header className="header">
        <h1>📚 हिंदी कहानियाँ</h1>
        <p>बच्चों के लिए प्रेरक और शिक्षाप्रद कहानियाँ</p>
      </header>

      <div className="stories-grid">
        {stories.map((story) => (
          <div
            key={story.id}
            className="story-card"
            onClick={() => setSelectedStory(story)}
          >
            <div className="story-title">
              <span style={{ fontSize: '2rem' }}>{story.emoji}</span>
              <span>{story.title}</span>
            </div>
            <div className="story-content">
              <p>{story.content.substring(0, 150)}...</p>
            </div>
          </div>
        ))}
      </div>

      <button
        className="add-story-btn"
        onClick={() => setShowAddForm(true)}
      >
        ➕ नई कहानी जोड़ें
      </button>

      {selectedStory && (
        <div className="modal-overlay" onClick={() => setSelectedStory(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedStory(null)}>
              ×
            </button>
            <div className="story-title" style={{ fontSize: '2rem' }}>
              <span style={{ fontSize: '3rem' }}>{selectedStory.emoji}</span>
              <span>{selectedStory.title}</span>
            </div>
            <div className="story-content">
              {selectedStory.content.split('\n\n').map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <div className="moral">
              {selectedStory.moral}
            </div>
          </div>
        </div>
      )}

      {showAddForm && (
        <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowAddForm(false)}>
              ×
            </button>
            <h2 style={{ marginBottom: '20px', color: '#667eea' }}>नई कहानी जोड़ें</h2>
            <form className="story-form" onSubmit={handleAddStory}>
              <input
                type="text"
                placeholder="कहानी का शीर्षक"
                value={newStory.title}
                onChange={(e) => setNewStory({ ...newStory, title: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="इमोजी (🐥)"
                value={newStory.emoji}
                onChange={(e) => setNewStory({ ...newStory, emoji: e.target.value })}
                required
              />
              <textarea
                placeholder="कहानी की विस्तृत सामग्री..."
                value={newStory.content}
                onChange={(e) => setNewStory({ ...newStory, content: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="सीख (Moral)"
                value={newStory.moral}
                onChange={(e) => setNewStory({ ...newStory, moral: e.target.value })}
                required
              />
              <button type="submit">कहानी जोड़ें</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
