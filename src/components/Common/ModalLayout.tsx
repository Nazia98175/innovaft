"use client";

import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Fragment } from "react";
import { CrossIcon } from "./Icons";

type ModalLayoutProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  dialogPanelClassName?: string;
};

const ModalLayout: React.FC<ModalLayoutProps> = ({
  isOpen,
  onClose,
  title,
  children,
  dialogPanelClassName,
}) => {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="bg-black opacity-[0.3] backdrop-blur-3xl fixed inset-0" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex justify-center p-4 items-center min-h-full relative">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel
                className={`bg-white p-6 rounded-2xl shadow-xl w-full  ${
                  dialogPanelClassName || ""
                }`}
              >
                <div className="flex items-center gap-2 justify-between w-full mb-[30px]">
                  {title && (
                    <DialogTitle
                      as="h3"
                      className="text-black text-[40px] font-bold leading-0"
                    >
                      {title}
                    </DialogTitle>
                  )}
                  <button
                    onClick={onClose}
                    className="bg-primary rounded-full p-1 w-fit cursor-pointer hover:rotate-180 duration-500 ease-in-out transition-all hover:scale-110 top-0 right-0 z-50"
                  >
                    <CrossIcon className="fill-white" />
                  </button>
                </div>
                <div className="mt-4">{children}</div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ModalLayout;
