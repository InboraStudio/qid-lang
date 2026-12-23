export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  { id: "what", question: "What is .qid?", answer: "A language for what is on the screen of Quin OS. A file describes windows or panels, what they show and what happens when someone uses them. The bar, the panels and the file manager of Quinland are written in it, and so can your own programs be." },
  { id: "quinland", question: "What is Quinland?", answer: "The second desktop of Quin OS. It places windows next to each other, and everything around them is a theme written in .qid. Quin Desktop, the first one, stays as it is." },
  { id: "compile", question: "Do I have to compile anything?", answer: "No. Type qid run file.qid and it starts. qid check file.qid looks for mistakes without starting it. If you want a program that needs no .qid file next to it, qidc emit turns the file into C." },
  { id: "app-shell", question: "What is the difference between an app and a shell?", answer: "An app has ordinary windows and runs on both desktops. A shell has panels, such as a bar or a launcher, and runs in Quinland. The language inside them is the same, but only an app can read and change files." },
  { id: "browser", question: "Is what I see on this site the real thing?", answer: "Yes. The engine from Quin OS is compiled to WebAssembly and runs in your browser. Only the desktop around it is a pretend one, with made-up music, weather, windows and files." },
  { id: "old", question: "What about files in the first version of the language?", answer: "They still work. A file without app or shell is in the first version, and qidc compiles it as before. The page \"Moving from the first version\" shows what each part became." },
  { id: "safe", question: "Is it safe to install someone's theme?", answer: "Themes from the store are checked and signed. A theme from GitHub is a program by someone you may not know, and nobody has checked it. theme install says so and asks first. The panels of a theme cannot read your files, but programs that come with it can." },
  { id: "share", question: "How do I share what I made?", answer: "A program made in the playground can be shared with a link. A theme goes in a public GitHub repository, and others type theme install owner/repo." },
];
