"use client";

import React from "react";
import {
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog";
import { CrossIcon } from "./Icons";

type ModalLayoutProps = {
  title?: string | React.ReactElement;
  popupClose?: boolean;
  children: React.ReactNode;
  dialogPanelClassName?: string;
  titleClassName?: string;
  headerClassName?: string;
  open?: boolean;
};

const ModalLayout: React.FC<ModalLayoutProps> = ({
  title,
  popupClose = true,
  children,
  dialogPanelClassName,
  titleClassName,
  headerClassName,
  open,
}) => {
  return (
    <DialogContent
      className={`p-4 flex h-full justify-content-center overflow-auto ${
        dialogPanelClassName || ""
      }`}
      onCloseAutoFocus={(e) => {
        // Prevent default behavior
        e.preventDefault();
      }}
    >
      <div className="md:p-6 p-3 md:rounded-2xl rounded-lg shadow-xl w-full bg-white h-fit overflow-auto my-auto">
        <div
          className={`gap-2 flex items-center justify-between w-full ${headerClassName}`}
        >
          <DialogHeader className="p-0 w-full">
            {title ? (
              <DialogTitle
                className={`text-black xl:text-[40px] lg:text-3xl text-2xl font-bold w-full ${titleClassName}`}
              >
                {title}
              </DialogTitle>
            ) : (
              // If no visible title is provided, add a screen-reader only title for accessibility
              <DialogTitle className="sr-only">Dialog</DialogTitle>
            )}
            {/* Add a description for screen readers */}
            <DialogDescription className="sr-only">
              Modal dialog content
            </DialogDescription>
          </DialogHeader>

          {popupClose && (
            <DialogClose className="ml-auto rounded-full p-1 w-fit cursor-pointer hover:rotate-180 duration-500 ease-in-out transition-all hover:scale-110 top-0 right-0 z-50">
              <CrossIcon />
            </DialogClose>
          )}
        </div>
        <div>{children}</div>
      </div>
    </DialogContent>
  );
};

export default ModalLayout;
