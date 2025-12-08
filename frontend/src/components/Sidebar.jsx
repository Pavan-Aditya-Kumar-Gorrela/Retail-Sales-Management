import React from 'react';
import { ChevronDown,ChevronUp , X , LayoutDashboard , Users , PlayCircle , ClipboardList , Files , XCircle , CheckCircle , Receipt , FileText } from 'lucide-react';
import NavItem from './NavItem';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <div className={`bg-gray-200 w-64 min-h-screen shadow-md fixed top-0 left-0 z-20 transition-all duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between bg-white p-5 rounded-md border border-gray-300">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-900 rounded flex items-center justify-center text-white font-bold">AY</div>
            <span className="font-semibold mt-[-18px] text-black">Vault</span>
          </div>
          <button 
            onClick={onClose}
            className="md:hidden text-gray-500 hover:text-gray-700"
          >
            
         
          </button>
          <ChevronDown className="w-4 h-4 mt-1 text-black"/>
        </div>
        <div className="text-sm text-gray-500 flex items-center ml-15 mt-[-34px]">
          Anurag Yadav
          
        </div>
        
      </div>
      
      <nav className="p-4 space-y-1">
        <NavItem icon={<LayoutDashboard className="w-5 h-5 text-gray-500" />} ><p className="text-gray-500">Dashboard</p></NavItem>
        <NavItem icon={<Users className="w-5 h-5 text-gray-500" />}><p className="text-gray-500">Nexus</p></NavItem>
        <NavItem icon={<PlayCircle className="w-5 h-5 text-gray-500" />}><p className="text-gray-500">Intake</p></NavItem>
        
        <div className="mt-6 bg-white">
          <div className="px-5 py-3  font-semibold text-gray-500  tracking-wider flex items-center gap-2">
    <ClipboardList className="w-5 h-5 text-gray-500" />
    Services
    <ChevronUp className="w-5 h-5 ml-20" />
  </div>
      <div className='ml-6'> 
          <NavItem icon={<PlayCircle className="w-5 h-5 text-gray-500" />}><p className="text-gray-500">Pre-active</p></NavItem>
          <NavItem icon={<Files className="w-5 h-5 text-gray-500" />}><p className="text-gray-500">Active</p></NavItem>
          <NavItem icon={<XCircle className="w-5 h-5 text-gray-500" />}><p className="text-gray-500">Blocked</p></NavItem>
          <NavItem icon={<CheckCircle className="w-5 h-5 text-gray-500" />}><p className="text-gray-500">Closed</p></NavItem>
        </div>
        </div>
        
        <div className="mt-4 bg-white">
          <div className="px-5 py-3  font-semibold text-gray-500  tracking-wider flex items-center gap-2">
    <Receipt className="w-5 h-5 text-gray-500" />
    Invoices
    <ChevronUp className="w-5 h-5 ml-20" />
  </div>
          <div className='ml-6'>
          <NavItem icon={<FileText className="w-5 h-5 text-gray-500" />}><p className="text-gray-500">Proforma Invoices</p></NavItem>
          <NavItem icon={<FileText className="w-5 h-5 text-gray-500" />}><p className="text-gray-500">Final Invoices</p></NavItem>
        </div>
        </div>
      </nav>
      
      
    </div>
  );
};

export default Sidebar;
