import { Navbar } from "@/components/Navbar";
const post = [
  {
    id: 1,
    title: "Introducing Vondo: The Future of No-Code Development",
    content: "Discover how Vondo is revolutionizing the way we build applications with its powerful no-code platform.",
  },
  {
    id: 2,
    title: "5 Reasons Why Vondo is the Best No-Code Platform",
    content: "Learn why Vondo stands out from the competition and why it's the go-to choice for developers and businesses alike.",
  },
  {
    id: 3,
    title: "How to Get Started with Vondo: A Step-by-Step Guide",
    content: "Ready to dive into the world of no-code development? Follow our comprehensive guide to get started with Vondo today.",
  },
  {
    id: 4,
    title: "Vondo Success Stories: Real-Life Examples of No-Code Development",
    content: "See how businesses and developers are using Vondo to create amazing applications without writing a single line of code.",
  },
  {
    id: 5,
    title: "The Future of No-Code Development: Trends and Predictions",
    content: "Explore the latest trends and predictions in the world of no-code development and how Vondo is shaping the future.",
  },
  {
    id: 6,

    title: "Vondo vs. Traditional Development: A Comparison",
    content: "Find out how Vondo compares to traditional development methods and why it's the superior choice for modern application building.",
  },
  {
    id: 7,
    title: "Vondo's Top Features: What Makes It Unique",
    content: "Discover the standout features of Vondo that make it a powerful and versatile no-code platform for developers and businesses.",     
  },
  {
    id: 8,
    title: "Vondo for Businesses: How It Can Transform Your Workflow",
    content: "Learn how Vondo can help businesses streamline their workflow, increase productivity, and accelerate their digital transformation.",
  },
  {
    id: 9,
    title: "Vondo for Developers: Empowering Creativity and Innovation",
    content: "See how Vondo empowers developers to unleash their creativity and innovate without the constraints of traditional coding.",
  },
  {
    id: 10,
    title: "Getting Started with Vondo: A Beginner's Guide",
    content: "New to no-code development? Our beginner's guide will help you get started with Vondo and build your first application.",
  },
  {
    id: 11,
    title: "Vondo's Community: Connecting No-Code Developers Worldwide",
    content: "Join the vibrant Vondo community and connect with no-code developers from around the world to share ideas, collaborate, and grow together.",
  },
  {
    id: 12,
    title: "Vondo's Roadmap: What's Next for the No-Code Platform",
    content: "Get a sneak peek into Vondo's roadmap and find out what's in store for the future of this innovative no-code platform.",
  },{
    id: 13,
    title: "Vondo's Impact on the Tech Industry: A Game-Changer for Developers",
    content: "Explore how Vondo is disrupting the tech industry and changing the way developers build applications, making it more accessible and efficient than ever before.",
  },
  {
    id: 14,
    title: "Vondo's User Experience: A Seamless No-Code Platform",
    content: "Discover how Vondo's intuitive user experience makes it easy for anyone to create powerful applications without coding, regardless of their technical background.",
  },
  {
    id: 15,
    title: "Vondo's Integration Capabilities: Connecting Your Apps with Ease",
    content: "Learn about Vondo's robust integration capabilities that allow you to connect your applications with popular services and APIs effortlessly.",
  }
]
export default function Home() {
  return (
    <>
      <Navbar />
      <div className="fixed w-full bg-black border-b-2 py-4 px-6 z-50">
        <h1 className="text-4xl font-bold text-white text-left mt-0.5 bg-transparent">Welcome to PostBox</h1>
      </div>
      <div className="pt-28 px-4 bg-gray-100 min-h-screen">
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4 pb-4">
          {post?.map((pst) => (
            <li key={pst.id} className="p-4 border rounded-lg bg-white shadow hover:shadow-lg transition">
              <h2 className="text-xl font-semibold text-black">{pst.title}</h2>
              <p className="text-gray-600 text-sm mt-2">{pst.content}</p>
              <div className="flex flex-row justify-between mt-4">
                <span className="text-xs text-green-500">Published on: {new Date().toLocaleDateString()}</span>
                <a href="#" className="text-xs text-blue-500 hover:underline">View Details</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}