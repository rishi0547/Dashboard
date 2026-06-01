"use client";

import { useState } from "react";
import { CalendarIcon } from "lucide-react";

import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ScrollArea } from "./ui/scroll-area";
import { Calendar } from "./ui/calendar";

const todoItems = [
  { id: "item-1", checked: true },
  { id: "item-2", checked: true },
  { id: "item-3", checked: false },
  { id: "item-4", checked: false },
  { id: "item-5", checked: false },
  { id: "item-6", checked: false },
  { id: "item-7", checked: false },
  { id: "item-8", checked: false },
  { id: "item-9", checked: true },
  { id: "item-10", checked: true },
  { id: "item-11", checked: true },
  { id: "item-12", checked: true },
  { id: "item-13", checked: true },
];

const TodoList = () => {
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const dateLabel = date
    ? new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
      }).format(date)
    : "Pick a date";

  return (
    <div>
      <h1 className="text-lg font-medium mb-6">Todo List</h1>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button className="w-full" type="button">
            <CalendarIcon />
            {date ? dateLabel : <span>Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(selectedDate) => {
              if (selectedDate) {
                setDate(selectedDate);
              }
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      <ScrollArea className="mt-4 h-[400px]">
        <div className="flex flex-col gap-4">
          {todoItems.map((item) => (
            <Card key={item.id} className="p-4">
              <div className="flex items-center gap-4">
                <Checkbox id={item.id} defaultChecked={item.checked} />
                <label
                  htmlFor={item.id}
                  className="text-sm text-muted-foreground"
                >
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                </label>
              </div>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default TodoList;
