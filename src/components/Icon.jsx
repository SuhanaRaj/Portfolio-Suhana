import {
  ArrowDown, ArrowUpRight, Award, BadgeCheck, Binary, Brain, Briefcase, Cloud, Code2,
  Database, Download, ExternalLink, Github, GraduationCap, Layers, Linkedin, Mail,
  MapPin, Menu, Phone, Server, Trophy, Users, Wrench, X,
} from 'lucide-react'

const icons = {
  ArrowDown, ArrowUpRight, Award, BadgeCheck, Binary, Brain, Briefcase, Cloud, Code2,
  Database, Download, ExternalLink, Github, GraduationCap, Layers, Linkedin, Mail,
  MapPin, Menu, Phone, Server, Trophy, Users, Wrench, X,
}

/** Renders an icon by name so content files can stay plain data. */
export default function Icon({ name, size = 18, ...rest }) {
  const Cmp = icons[name] || ArrowUpRight
  return <Cmp size={size} strokeWidth={1.75} aria-hidden="true" {...rest} />
}
