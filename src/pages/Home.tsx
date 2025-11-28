import HomeActionButton from "@/components/actions/HomeActionButton";
import Card from "@/components/Card";
import { ListTodo, PlusCircle, Settings, Sparkles } from "lucide-react";

const Home = () => {
  return (
    <div>
      <Card className="text-center">
        <div className="flex items-center justify-center mb-3">
          <Sparkles size={28} className="text-yellow-400 mr-2 animate-pulse" />
          <h1 className="text-3xl font-extrabold text-white tracking-wide">
            Welcome Back!
          </h1>
          <Sparkles size={28} className="text-yellow-400 ml-2 animate-pulse" />
        </div>

        <p className="text-gray-300 text-lg leading-relaxed font-semibold">
          Stay productive and organized — manage your tasks efficiently and keep
          track of your goals every day.
        </p>
      </Card>

      <div className="mt-3">
        <Card>
          <HomeActionButton
            icon={ListTodo}
            label="My Tasks"
            link="/tasks"
            className="bg-blue-500/80 hover:bg-blue-400"
          />
          <HomeActionButton
            icon={PlusCircle}
            label="Add Task"
            link="/tasks/add"
            className="bg-green-500/80 hover:bg-green-400"
          />
          <HomeActionButton
            icon={Settings}
            label="Profile"
            link="/profile"
            className="bg-purple-500/80 hover:bg-purple-400"
          />
        </Card>
      </div>
    </div>
  );
};

export default Home;
