import React, { useState, useMemo, useRef, useEffect } from 'react';
import style from './multiSelect.module.css';

export const Multiselect = ({
                                options = [],
                                onSelectionChange,
                                selectedOptions = [],
                                placeholder,
                            }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const selectRef = useRef(null);

    const isEmptyOptions = options.length === 0;

    const filteredOptions = useMemo(() => {
        if (isEmptyOptions) return [];
        return options.filter(option =>
            option.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
            option.value.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [options, searchTerm, isEmptyOptions]);

    const handleSelectOption = (option) => {
        if (!selectedOptions.some(opt => opt.value === option.value)) {
            onSelectionChange([...selectedOptions, option]);
        }
        setSearchTerm('');
        setIsOpen(false);
    };

    const handleRemove = (valueToRemove) => {
        onSelectionChange(selectedOptions.filter(opt => opt.value !== valueToRemove));
    };

    const handleClickOutside = (event) => {
        if (selectRef.current && !selectRef.current.contains(event.target)) {
            setIsOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className={style.multiselectContainer} ref={selectRef}>
            <div
                className={style.selectHeader}
                onClick={() => !isEmptyOptions && setIsOpen(!isOpen)}
                style={isEmptyOptions ? { cursor: 'not-allowed', opacity: 0.7 } : {}}
                title={isEmptyOptions ? "The options aren't allowed" : ""}
            >
                {isEmptyOptions ? "The options aren't allowed" : placeholder}
                {!isEmptyOptions && (
                    <span className={style.arrow}>{isOpen ? '▲' : '▼'}</span>
                )}
            </div>

            {isOpen && !isEmptyOptions && (
                <div className={style.dropdown}>
                    <div className={style.searchContainer}>
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className={style.searchInput}
                            autoFocus
                        />
                    </div>
                    <div className={style.optionsList}>
                        {(searchTerm ? filteredOptions : options).length > 0 ? (
                            (searchTerm ? filteredOptions : options).map((option) => (
                                <div
                                    key={option.value}
                                    className={`${style.optionItem} ${
                                        selectedOptions.some(opt => opt.value === option.value) ? style.selected : ''
                                    }`}
                                    onClick={() => handleSelectOption(option)}
                                >
                                    {option.label} ({option.value})
                                </div>
                            ))
                        ) : (
                            <div className={style.noResults}>No matches</div>
                        )}
                    </div>
                </div>
            )}
            {selectedOptions.length > 0 && (
                <div className={style.selectedOptions}>
                    {selectedOptions.map(opt => (
                        <div key={opt.value} className={style.selectedOption}>
                            <span>{opt.label} ({opt.value})</span>
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleRemove(opt.value);
                                }}
                                className={style.removeButton}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};