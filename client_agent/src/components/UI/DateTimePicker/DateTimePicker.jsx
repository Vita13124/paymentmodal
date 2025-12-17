import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import './dark-datepicker.css'; // кастомные стили

const DateTimePicker = ({ onChange }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleChange = (date) => {
    setSelectedDate(date);
    if (onChange) onChange(date);
  };

  return (
    <div className="flex flex-col gap-2 w-fit p-2 bg-[#0d0f1a] text-white rounded-xl">
      <label className="text-sm text-gray-300">Выбери дату и время:</label>
      <DatePicker
        selected={selectedDate}
        onChange={handleChange}
        showTimeSelect
        timeFormat="HH:mm"
        timeIntervals={15}
        dateFormat="Pp"
        timeCaption="Время"
        className="p-2 rounded bg-[#1a1b26] text-white border-none focus:outline-none"
        calendarClassName="dark-datepicker"
        popperClassName="z-50"
      />
    </div>
  );
};

export default DateTimePicker;
