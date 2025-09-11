import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/react';

const Dropdown = ({ 
    label, 
    options, 
    selectedValue, 
    onSelect, 
    placeholder = "Select an option",
    htmlFor,
    compact = false,
    showIcons = false,
    buttonContent = null,
    buttonClassName = "",
    menuPosition = "left",
    maxHeight = "240px",
    error
}) => {
    return (
        <div className={compact ? "flex items-center gap-2" : ""}>
            {label && (
                <label className={`text-slate-700 text-sm font-medium ${compact ? "" : "block leading-normal pb-2"} ${error ? 'text-red-600' : ''}`} htmlFor={htmlFor}>
                    {label}
                </label>
            )}
            <Menu as="div" className="relative">
                <MenuButton className={buttonContent ? buttonClassName : `form-select flex min-w-0 flex-1 resize-none overflow-hidden rounded-md text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 border ${error ? 'border-red-500' : 'border-gray-300'} bg-white placeholder:text-gray-400 text-sm font-normal justify-between items-center data-active:ring-2 data-active:ring-blue-500 ${compact ? "h-10  pr-3 pl-3 w-auto min-w-[200px]" : "w-full h-12 p-3"}`}>
                    {buttonContent || (
                        <>
                            <span>{selectedValue || placeholder}</span>
                            <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </>
                    )}
                </MenuButton>
                
                <MenuItems 
                    className={`absolute z-50 mt-1 ${buttonContent ? 'w-48' : 'w-full'} bg-white shadow-lg rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 focus:outline-none data-closed:scale-95 data-closed:opacity-0 data-open:scale-100 data-open:opacity-100 transition-all duration-100 origin-top overflow-y-auto ${
                        menuPosition === 'right' ? 'right-0' : 'left-0'
                    }`}
                    style={{ maxHeight }}
                >
                    {options.map((option, index) => (
                        <div key={option.value || index}>
                            {option.divider ? (
                                <hr className="my-1 border-gray-200" />
                            ) : (
                                <MenuItem className="group">
                                    <button
                                        onClick={() => onSelect(option.value)}
                                        className={`w-full text-left px-4 py-2 text-sm flex items-center transition-colors ${
                                            option.danger 
                                                ? 'text-red-600 group-data-focus:bg-red-50 hover:bg-red-50'
                                                : selectedValue === option.value 
                                                    ? 'bg-blue-50 text-blue-900 font-medium' 
                                                    : 'text-gray-700 group-data-focus:bg-gray-100 hover:bg-gray-100'
                                        }`}
                                    >
                                        {showIcons && option.icon && (
                                            <span className="material-symbols-outlined text-lg mr-3">{option.icon}</span>
                                        )}
                                        <span>{option.label}</span>
                                        {!showIcons && selectedValue === option.value && (
                                            <svg className="h-4 w-4 text-blue-600 ml-auto" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                    </button>
                                </MenuItem>
                            )}
                        </div>
                    ))}
                </MenuItems>
            </Menu>
            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
};

export default Dropdown;
