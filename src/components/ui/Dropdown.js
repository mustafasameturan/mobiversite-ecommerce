import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/react';

const Dropdown = ({ 
    label, 
    options, 
    selectedValue, 
    onSelect, 
    placeholder = "Select an option",
    htmlFor,
    compact = false
}) => {
    return (
        <div className={compact ? "flex items-center gap-2" : ""}>
            <label className={`text-slate-700 text-sm font-medium ${compact ? "" : "block leading-normal pb-2"}`} htmlFor={htmlFor}>
                {label}
            </label>
            <Menu as="div" className="relative">
                <MenuButton className={`form-select flex min-w-0 flex-1 resize-none overflow-hidden rounded-md text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-300 bg-white placeholder:text-gray-400 text-sm font-normal justify-between items-center data-active:ring-2 data-active:ring-blue-500 ${compact ? "h-10  pr-3 pl-3 w-auto min-w-[200px]" : "w-full h-12 p-3"}`}>
                    <span>{selectedValue || placeholder}</span>
                    <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </MenuButton>
                
                <MenuItems className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 focus:outline-none data-closed:scale-95 data-closed:opacity-0 data-open:scale-100 data-open:opacity-100 transition-all duration-100 origin-top">
                    {options.map((option) => (
                        <MenuItem key={option.value} className="group">
                            <button
                                onClick={() => onSelect(option.value)}
                                className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between group-data-focus:bg-blue-100 transition-colors ${
                                    selectedValue === option.value 
                                        ? 'bg-blue-50 text-blue-900 font-medium' 
                                        : 'text-gray-900 group-data-focus:text-blue-900'
                                }`}
                            >
                                <span>{option.label}</span>
                                {selectedValue === option.value && (
                                    <svg className="h-4 w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                )}
                            </button>
                        </MenuItem>
                    ))}
                </MenuItems>
            </Menu>
        </div>
    );
};

export default Dropdown;
