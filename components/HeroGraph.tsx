import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const HeroGraph: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // Clear previous
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr("width", "100%")
      .attr("height", "100%")
      .attr("viewBox", `0 0 ${width} ${height}`)
      .style("position", "absolute")
      .style("top", 0)
      .style("left", 0)
      .style("z-index", 0)
      .style("opacity", 0.4);

    // Data generation
    const nodeCount = 60;
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      id: i,
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 3 + 2,
      group: Math.floor(Math.random() * 3) 
    }));

    const links: any[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const targets = Math.floor(Math.random() * 2) + 1;
      for (let j = 0; j < targets; j++) {
        const target = Math.floor(Math.random() * nodeCount);
        if (target !== i) {
          links.push({ source: i, target: target });
        }
      }
    }

    const simulation = d3.forceSimulation(nodes as any)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance(150))
      .force("charge", d3.forceManyBody().strength(-100))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("x", d3.forceX(width / 2).strength(0.01))
      .force("y", d3.forceY(height / 2).strength(0.01));

    const link = svg.append("g")
      .attr("stroke", "#38bdf8")
      .attr("stroke-opacity", 0.3)
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke-width", 1);

    const node = svg.append("g")
      .attr("stroke", "#fff")
      .attr("stroke-width", 1.5)
      .selectAll("circle")
      .data(nodes)
      .join("circle")
      .attr("r", (d) => d.r)
      .attr("fill", (d) => d.group === 0 ? "#0ea5e9" : d.group === 1 ? "#6366f1" : "#14b8a6")
      .attr("fill-opacity", 0.8);

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node
        .attr("cx", (d: any) => d.x)
        .attr("cy", (d: any) => d.y);
    });

    // Gentle float animation
    const interval = setInterval(() => {
        simulation.alpha(0.1).restart();
    }, 5000);

    return () => {
        simulation.stop();
        clearInterval(interval);
    }
  }, []);

  return <svg ref={svgRef} className="pointer-events-none" />;
};

export default HeroGraph;