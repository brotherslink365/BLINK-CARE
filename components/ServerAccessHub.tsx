import React, { useState } from 'react';
import { Server, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { APP_CONTENT } from '../constants';

const ServerAccessHub: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [expandedItems, setExpandedItems] = useState<string[]>([]);
    const { title, links } = APP_CONTENT.serverHub;

    const toggleExpand = (id: string) => {
        setExpandedItems(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    const renderLinks = (items: typeof links) => {
        return items.map((link) => {
            const hasSubLinks = link.subLinks && link.subLinks.length > 0;
            const isExpanded = expandedItems.includes(link.id);

            if (hasSubLinks) {
                return (
                    <div key={link.id} className="flex flex-col rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                        <button
                            onClick={() => toggleExpand(link.id)}
                            className="flex items-center justify-between p-3 w-full text-left hover:bg-gray-100 transition-colors"
                        >
                            <span className="font-medium text-gray-700">{link.title}</span>
                            {isExpanded ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                        </button>

                        <div
                            className={`transition-all duration-300 ease-in-out pl-4 pr-2 bg-white ${isExpanded ? 'max-h-96 opacity-100 py-2' : 'max-h-0 opacity-0 py-0'
                                }`}
                        >
                            <div className="flex flex-col gap-2">
                                {renderLinks(link.subLinks!)}
                            </div>
                        </div>
                    </div>
                );
            }

            return (
                <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 bg-white hover:bg-gray-50 rounded-xl border border-gray-100 text-gray-700 transition-colors"
                >
                    <span className="font-medium">{link.title}</span>
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                </a>
            );
        });
    };

    return (
        <div className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100 overflow-hidden">
            {/* Main Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-[#0088CC] hover:bg-[#0077b3] text-white p-4 rounded-2xl flex items-center justify-between transition-colors duration-200"
            >
                <div className="flex items-center gap-3">
                    <Server className="w-6 h-6" />
                    <span className="font-semibold text-lg">{title}</span>
                </div>
                {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>

            {/* Dropdown Content */}
            <div
                className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 mt-2' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="flex flex-col gap-2 p-2 overflow-y-auto max-h-[400px]">
                    {renderLinks(links)}
                </div>
            </div>
        </div>
    );
};

export default ServerAccessHub;