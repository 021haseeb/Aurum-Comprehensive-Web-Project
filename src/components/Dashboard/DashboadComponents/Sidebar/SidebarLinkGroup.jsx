import React from 'react';
import { useState } from 'react';

// interface  {
//   children: (handleClick: () => void, open: boolean) => ReactNode;
//   activeCondition: boolean;
// }

const SidebarLinkGroup = ({
  children,
  activeCondition,
}) => {
  const [open, setOpen] = useState(activeCondition);

  const handleClick = () => {
    setOpen(!open);
  };

  return <li>{children(handleClick, open)}</li>;
};

export default SidebarLinkGroup;
