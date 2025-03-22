"use client";

import {
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogClose,
} from "@/components/ui/dialog";
import { CrossIcon } from "./Icons";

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
      className={`p-4 flex h-full justify-content-center overflow-auto ${
        dialogPanelClassName || ""
      }`}
    >
      <div className="md:p-6 p-3 md:rounded-2xl rounded-lg shadow-xl w-full bg-white h-fit overflow-auto my-auto">
        <div className="flex items-center gap-2 justify-between w-full ">
          {title && (
            <DialogHeader className="p-0">
              <DialogTitle className="text-black xl:text-[40px] lg:text-3xl text-2xl font-bold">
                {title}
              </DialogTitle>
            </DialogHeader>
          )}
          <DialogClose className="ml-auto rounded-full p-1 w-fit cursor-pointer hover:rotate-180 duration-500 ease-in-out transition-all hover:scale-110 top-0 right-0 z-50">
            <CrossIcon />
          </DialogClose>
        </div>
        <div>{children}</div>
      </div>
    </DialogContent>
  );
};

export default ModalLayout;
