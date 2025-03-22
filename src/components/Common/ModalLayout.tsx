"use client";

import {
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogClose,
} from "@/components/ui/dialog";
import { X } from "lucide-react";

type ModalLayoutProps = {
  title?: string;
  children: React.ReactNode;
  dialogPanelClassName?: string;
};

const ModalLayout: React.FC<ModalLayoutProps> = ({
  title,
  children,
  dialogPanelClassName,
}) => {
  return (
    <DialogContent
      className={`p-6 rounded-2xl shadow-xl w-full bg-white ${
        dialogPanelClassName || ""
      }`}
    >
      <div className="flex items-center gap-2 justify-between w-full mb-[30px]">
        {title && (
          <DialogHeader className="p-0 space-y-0">
            <DialogTitle className="text-black text-[40px] font-bold leading-0">
              {title}
            </DialogTitle>
          </DialogHeader>
        )}
        <DialogClose className="bg-primary rounded-full p-1 w-fit cursor-pointer hover:rotate-180 duration-500 ease-in-out transition-all hover:scale-110 top-0 right-0 z-50">
          <X className="fill-white h-4 w-4" />
        </DialogClose>
      </div>
      <div className="mt-4">{children}</div>
    </DialogContent>
  );
};

export default ModalLayout;
