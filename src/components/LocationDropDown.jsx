import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDownIcon } from "@radix-ui/react-icons";

export default function LocationDropDown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex w-48 items-center justify-between rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-0">
          All Locations
          <ChevronDownIcon className="ml-2 h-4 w-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="bottom"
        sideOffset={4}
        avoidCollisions={false}
        className="w-[--radix-dropdown-menu-trigger-width] bg-white shadow-md border-gray-200 outline-none
    data-[state=open]:animate-in data-[state=closed]:animate-out
    data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
    data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95
    data-[side=bottom]:slide-in-from-top-2"
      >
        <DropdownMenuItem className="hover:bg-gray-100 cursor-pointer focus:outline-none ">
          Mumbai
        </DropdownMenuItem>
        <DropdownMenuItem className="hover:bg-gray-100 cursor-pointer focus:outline-none">
          Delhi
        </DropdownMenuItem>
        <DropdownMenuItem className="hover:bg-gray-100 cursor-pointer focus:outline-none">
          Bangalore
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
