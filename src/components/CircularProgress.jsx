/**
 * The `CircularProgress` component in React renders a circular progress indicator with customizable
 * size and progress level.
 * @returns The `CircularProgress` component is being returned, which is a circular progress indicator
 * rendered using SVG elements. It consists of two circles, one static circle representing the
 * background and another animated circle representing the progress. The progress of the animated
 * circle is determined by the `progress` prop passed to the component.
 */

import PropTypes from 'prop-types'

const CircularProgress = ({ size, progress }) => {
  const strokeDasharray = 2 * Math.PI * 58
  const strokeDashoffset = strokeDasharray + (strokeDasharray * progress) / 100
  const tipAngle = ((1 - progress / 100) * 360 - 90) * (Math.PI / 180)
  const tipX = 60 + 58 * Math.cos(tipAngle)
  const tipY = 60 + 58 * Math.sin(tipAngle)

  return (
    <svg width={size} height={size} viewBox="-5 -5 130 130" role="timer" className="svg-shadow-sm progress-svg">
      <circle
        cx="60"
        cy="60"
        r="58"
        fill="#fff"
        className="progress-circle-static"
        strokeWidth="4"
      />
      <circle
        cx="60"
        cy="60"
        r="58"
        fill="none"
        className="progress-circle"
        strokeWidth="4"
        transform="rotate(-90 60 60)"
        strokeDasharray={strokeDasharray}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
      />
      <circle cx={tipX} cy={tipY} r="4.5" className="progress-tip" />
    </svg>
  )
}

export default CircularProgress

CircularProgress.propTypes = {
    size: PropTypes.number,
    progress: PropTypes.number,
}
