import React, { useState, useRef, useEffect } from "react"
import "./SearchableSelect.css"

export default function SearchableSelect({ options, placeholder,setItem }) {
    const [search, setSearch] = useState("")
    const [isOpen, setIsOpen] = useState(false)
    const [selected, setSelected] = useState("")
    const containerRef = useRef(null)

    const filtered = options.filter((opt) =>
        opt.toLowerCase().includes(search.toLowerCase())
    )

    const handleSelect = (value) => {
        setSelected(value)
        setItem(value)
        setSearch("")
        setIsOpen(false)
    }

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setIsOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
        <div className="select-container" ref={containerRef}>

            <div className="select-trigger" onClick={() => setIsOpen(!isOpen)}>
                {selected || placeholder}
                <span className="arrow">{isOpen ? "▲" : "▼"}</span>
            </div>
            {isOpen && (
                <div className="select-dropdown">
                    <input
                        type="text"
                        className="select-search"
                        placeholder={"Поиск..."}

                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <div className="select-options">
                        {filtered.length > 0 ? (
                            filtered.map((opt) => (
                                <div
                                    key={opt}
                                    className="select-option"
                                    onClick={() => handleSelect(opt)}
                                >
                                    {opt}
                                </div>
                            ))
                        ) : (
                            <div className="select-no-results">Ничего не найдено</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
