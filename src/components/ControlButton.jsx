/**
 * The ControlButton component in React renders a button with specified text, onClick function,
 * disabled state, button type, and label.
 * @returns The `ControlButton` component is being returned. It is a functional component that renders
 * a button element with the specified text, onClick function, disabled state, buttonType, and label.
 */

import PropTypes from 'prop-types'

const ControlButton = ({ text, onClick, disabled, buttonType, label, size }) => {
    const buttonClass = `btn btn-${buttonType}${size ? ` btn-${size}` : ''} shadow-sm`

    return (
        <button onClick={onClick} disabled={disabled} className={buttonClass} aria-label={label}>
            {text}
        </button>
    )
}

export default ControlButton

ControlButton.propTypes = {
    text: PropTypes.string,
    onClick: PropTypes.func,
    disabled: PropTypes.bool,
    buttonType: PropTypes.string,
    label: PropTypes.string,
    size: PropTypes.string,
}
