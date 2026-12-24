import i18next from "i18next";
import { CommentIcon } from "outline-icons";
import { createLazyComponent } from "~/components/LazyLoad";
import { Hook, PluginManager } from "~/utils/PluginManager";
import config from "../plugin.json";
import { enTranslations, zhCNTranslations } from "./translations";

// Register plugin-scoped translations without modifying core locale files
i18next.addResourceBundle("zh_CN", "translation", zhCNTranslations, true, true);
i18next.addResourceBundle("en", "translation", enTranslations, true, true);
i18next.addResourceBundle("en_US", "translation", enTranslations, true, true);

const RAGChat = createLazyComponent(() => import("./RAGChat"));

PluginManager.add([
  {
    ...config,
    type: Hook.SidebarLink,
    value: {
      to: "/rag/chat",
      icon: <CommentIcon />,
      label: "AI Assistant",
      exact: false,
    },
  },
  {
    ...config,
    type: Hook.Route,
    value: {
      path: "/rag/chat/:sessionId?",
      exact: true,
      component: RAGChat,
    },
  },
]);
