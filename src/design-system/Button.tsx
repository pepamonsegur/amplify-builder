import styles from './Button.module.css';
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'tertiary';
type Size = 'small' | 'default';

type CommonProps = {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
};

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
} & CommonProps;

type NativeButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & CommonProps;

type ButtonProps = AnchorProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    loading = false,
    disabled,
    children,
    size,
    className = '',
    ...rest
  } = props as ButtonProps;

  const isDisabled = disabled || loading;
  const sizeClass = size === 'small' ? styles.small : '';
  const classes = `${styles.button} ${styles[variant]} ${sizeClass} ${isDisabled ? styles.disabled : ''} ${className}`;

  // Anchor button with smooth scroll
  if ('href' in props) {
    const isAnchorLink = props.href.startsWith('#');

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
      if (isAnchorLink) {
        e.preventDefault();
        const target = document.querySelector(props.href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }

      // Allow optional custom onClick
      if (props.onClick) {
        props.onClick(e);
      }
    };

    return (
      <a
        className={classes}
        aria-disabled={isDisabled}
        aria-busy={loading}
        onClick={handleClick}
        target={isAnchorLink ? undefined : props.target ?? '_blank'}
        rel={isAnchorLink ? undefined : props.rel ?? 'noopener noreferrer'}
        {...(rest as AnchorProps)}
      >
        {loading ? '⏳' : children}
      </a>
    );
  }

  // Native button
  return (
    <button
      className={classes}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={loading}
      {...(rest as NativeButtonProps)}
    >
      {loading ? '⏳' : children}
    </button>
  );
}