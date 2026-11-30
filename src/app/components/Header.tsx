import { Phone, Menu } from "lucide-react";
import { Button } from "./ui/button";
import {useState} from "react";
import { phones } from "@/app/utils/phone";
import { Link } from 'react-router'
import { router } from '@/app/router'

export function Header() {
  const [showMenu, setShowMenu] = useState<boolean>(false);
  const root = router.routes.find(route => route.path === '/')

  const sections = [
    {
     name: 'About',
     path: '#about'
    },
    {
      name: 'Service Areas',
      path: '#area'
    },
    {
      name: "Services",
      path: "#services"
    },
  ]
  function renderMenu(){
    return <nav className="flex gap-6">
      <ul className={'flex gap-4 flex-col sm:flex-row'}>
        {
          sections.map((section, i) =>
            <li key={i} className="hover:text-primary transition-colors">
                <Link to={`/${section.path}`}>{section.name}</Link>
            </li>
          )
        }
        {
          root?.children?.filter(route => route.path)?.map((route , i)=>
              <li key={i} className="hover:text-primary transition-colors">
                <Link to={route.path as string}>{route.path}</Link>
              </li>
          )
        }
      </ul>
    </nav>
  }
  return (
    <header className="bg-black text-white sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-full p-2">
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="16" cy="16" r="14" stroke="black" strokeWidth="2" />
                <circle cx="16" cy="16" r="4" fill="black" />
                <path
                  d="M16 2 L16 12 M16 20 L16 30 M2 16 L12 16 M20 16 L30 16"
                  stroke="black"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">AutoTireRescue.com</h1>
              <h2 className="text-xs text-gray-300">Roadside Assistance, Tire Repair & Lockout Services</h2>
            </div>
          </div>

          {/* Contact */}
          <div className="hidden md:flex items-center gap-6">
            {renderMenu()}
            <div className="flex flex-col gap-1">
              {phones.map((phone) => (
                <Button key={phone} className="bg-primary text-black hover:bg-primary/90">
                  <Phone className="mr-2 h-4 w-4" />
                  <a href={`tel:${phone}`} >Call Now: { phone }</a>
                </Button>
              ))}
            </div>
          </div>
          <div className={`
  md:hidden absolute -z-1 top-16 left-0 right-0 bg-black p-4 shadow-lg
  transition-all duration-300 ease-in-out
  ${showMenu 
    ? 'opacity-100 translate-y-0' 
    : 'opacity-0 -translate-y-4 pointer-events-none'
  }
`}>
  {renderMenu()}
</div>
          {/* Mobile menu button */}
          <Button onClick={() => setShowMenu(!showMenu)} variant="ghost" className="md:hidden text-white">
            <Menu className="h-6 w-6" />

          </Button>
        </div>
      </div>
    </header>
  );
}
