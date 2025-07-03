  import styles from './Button.module.css';
  import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

  type Variant = 'primary' | 'secondary';

  type CommonProps = {
    variant?: Variant;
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
      className = '',
      ...rest
    } = props as ButtonProps; // will narrow below

    const isDisabled = disabled || loading;
    const classes = `${styles.button} ${styles[variant]} ${isDisabled ? styles.disabled : ''} ${className}`;

    if ('href' in props) {
      return (
        <a
          className={classes}
          aria-disabled={isDisabled}
          aria-busy={loading}
          {...(rest as AnchorProps)}
        >
          {loading ? '⏳' : children}
        </a>
      );
    }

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