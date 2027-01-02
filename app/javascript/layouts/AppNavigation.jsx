import { Disclosure, Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { Link, usePage } from "@inertiajs/react";
import useI18n from "~/hooks/useI18n";
import { logout_path, root_path, users_path } from "~/routes";

function AppNavigation() {
    const { t } = useI18n();
    const { name, canViewUsers } = usePage().props

    return (
        <Disclosure as="nav" className="relative">
            <div className="relative flex items-center justify-between px-4">
                <div className="relative">
                    logo
                </div>
                <div className="absolut inset-y-0 right-0 flex items-center">
                    {name ? (
                        <Menu as="div" className="relative">
                            <MenuButton className="relative flex rouded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500" >
                                {name}
                            </MenuButton>

                            <MenuItems
                                className="z-20 absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg outline outline-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                            >
                                {canViewUsers && (
                                    <MenuItem>
                                        <Link
                                            href={users_path()}
                                            className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:outline-hidden w-full text-left"
                                        >
                                          Users
                                        </Link>
                                    </MenuItem>
                                )}
                                <MenuItem>
                                    <Link
                                        method="delete"
                                        href={logout_path()}
                                        className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:outline-hidden w-full text-left"
                                    >
                                        Logout
                                    </Link>
                                </MenuItem>
                            </MenuItems>
                        </Menu>                        
                    ) : (
                        <Link
                            href={root_path()}
                            className={'text-white hover:bg-gray-100 hover:text-gray-900'}
                        >
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </Disclosure>
    )
}

export default AppNavigation;