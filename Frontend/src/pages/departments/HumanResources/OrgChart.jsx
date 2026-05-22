import React, { useState, useEffect, useRef } from 'react';
import { Spin, Popover } from 'antd';
import PropTypes from 'prop-types';
import { Tree, TreeNode } from 'react-organizational-chart';
import { Network, Search, ShieldAlert, Mail, Calendar, Star, Target, ChevronUp, ChevronDown, ZoomIn, ZoomOut, Maximize } from 'lucide-react';
import './OrgChart.scss';
import { getOrganizationHierarchy } from '../../../api/employee.api';

// Utilities
const getRiskColor = (risk) => {
  switch (risk?.toLowerCase()) {
    case 'high': return '#ef4444'; // Red
    case 'medium': return '#f59e0b'; // Amber
    case 'low': return '#10b981'; // Green
    default: return '#e2e8f0'; // Gray empty
  }
};

const getRiskLabel = (risk) => {
  switch (risk?.toLowerCase()) {
    case 'high': return 'Riesgo alto';
    case 'medium': return 'Riesgo medio';
    case 'low': return 'Bajo riesgo';
    default: return 'Sin evaluar';
  }
};

const calculateTenure = (joiningDate) => {
  if (!joiningDate) return 'Desconocida';
  const start = new Date(joiningDate);
  const now = new Date();

  if (isNaN(start.getTime())) return 'Desconocida';

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();

  if (months < 0) {
    years--;
    months += 12;
  }

  if (years === 0 && months === 0) return 'Menos de 1 mes';

  let result = [];
  if (years > 0) result.push(`${years} ${years === 1 ? 'año' : 'años'}`);
  if (months > 0) result.push(`${months} ${months === 1 ? 'mes' : 'meses'}`);

  return result.join(' y ');
};

const TooltipContent = ({ employee }) => (
  <div className="org-tooltip-content">
    <div className="tt-row">
      <Mail size={16} />
      <span>{employee.email || 'correo@ejemplo.com'}</span>
    </div>
    <div className="tt-row">
      <Calendar size={16} />
      <span>Antigüedad: {calculateTenure(employee.joiningDate)}</span>
    </div>

    <div className={`tt-risk-badge ${employee.riskLevel?.toLowerCase() || 'none'}`}>
      <ShieldAlert size={12} style={{ marginRight: '4px', verticalAlign: '-2px', color: 'currentColor' }} />
      {getRiskLabel(employee.riskLevel)}
    </div>

    <div className="tt-section">
      <h5 className="strengths"><Star size={14} /> FORTALEZAS</h5>
      <p>{employee.strengths || 'No registradas aún.'}</p>
    </div>

    <div className="tt-section">
      <h5 className="opportunities"><Target size={14} /> OPORTUNIDADES</h5>
      <p>{employee.opportunities || 'No registradas aún.'}</p>
    </div>
  </div>
);

const EmployeeNode = ({ employee, expandedNodes, toggleNode }) => {
  const isExpanded = expandedNodes[employee.id] !== false; // Default true
  const hasChildren = employee.children && employee.children.length > 0;

  return (
    <div className="org-node-container">
      <Popover
        content={<TooltipContent employee={employee} />}
        trigger="click"
        placement="right"
        overlayClassName="org-tooltip-popover"
      >
        <div
          className="org-employee-card"
          style={{ '--risk-color': getRiskColor(employee.riskLevel) }}
        >
          {employee.riskLevel && (
            <div className="org-card-shield">
              <ShieldAlert size={14} />
            </div>
          )}

          <div className="org-card-content">
            <div className="org-avatar">
              {employee.name ? employee.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <h4 className="org-name" title={employee.name}>{employee.name}</h4>
            <p className="org-department" title={employee.department}>{employee.department || 'Sin Departamento'}</p>
            <p className="org-position" title={employee.position}>{employee.position || 'Empleado'}</p>
          </div>

          {hasChildren && (
            <div
              className="expand-toggle"
              onClick={(e) => {
                e.stopPropagation();
                toggleNode(employee.id);
              }}
            >
              {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </div>
          )}
        </div>
      </Popover>
    </div>
  );
};

EmployeeNode.propTypes = {
  employee: PropTypes.object.isRequired,
  expandedNodes: PropTypes.object.isRequired,
  toggleNode: PropTypes.func.isRequired
};

const OrgChart = () => {
  const [hierarchyData, setHierarchyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedNodes, setExpandedNodes] = useState({}); // id -> true/false
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    fetchHierarchy();
  }, []);

  const fetchHierarchy = async () => {
    try {
      setLoading(true);
      const data = await getOrganizationHierarchy();
      setHierarchyData(data);
    } catch (error) {
      console.error("Error fetching org hierarchy:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleNode = (nodeId) => {
    setExpandedNodes(prev => ({
      ...prev,
      [nodeId]: prev[nodeId] === false ? true : false
    }));
  };

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 2));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.4));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Pan handlers
  const onMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const onMouseMove = (e) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const onMouseUp = () => setIsDragging(false);

  const renderChildren = (nodes) => {
    if (!nodes || nodes.length === 0) return null;
    return nodes.map((node) => {
      const isExpanded = expandedNodes[node.id] !== false;
      return (
        <TreeNode key={node.id} label={<EmployeeNode employee={node} expandedNodes={expandedNodes} toggleNode={toggleNode} />}>
          {isExpanded && renderChildren(node.children)}
        </TreeNode>
      );
    });
  };

  if (loading) {
    return (
      <div className="org-loading">
        <Spin size="large" tip="Cargando Árbol Jerárquico..." />
      </div>
    );
  }

  if (hierarchyData.length === 0) {
    return (
      <div className="org-empty">
        <Network size={48} color="#cbd5e1" />
        <p>No hay datos de jerarquía disponibles.</p>
        <p className="org-empty-sub">Asegúrate de asignar Managers a los empleados.</p>
      </div>
    );
  }

  return (
    <div className="org-chart-wrapper">
      <div className="org-chart-toolbar">
        <div className="filter-group">
          <Search size={16} />
          <span>Filtros:</span>
          <select defaultValue="all">
            <option value="all">Todos los dptos...</option>
            <option value="tech">Tecnología</option>
            <option value="hr">RRHH</option>
          </select>
          <select defaultValue="all">
            <option value="all">Todos los riesgos</option>
            <option value="high">Riesgo Alto</option>
            <option value="medium">Riesgo Medio</option>
          </select>
        </div>

        <div className="zoom-controls">
          <button onClick={handleZoomOut} title="Alejar"><ZoomOut size={16} /></button>
          <span>{Math.round(zoom * 100)}%</span>
          <button onClick={handleZoomIn} title="Acercar"><ZoomIn size={16} /></button>
          <button onClick={handleReset} title="Restablecer" style={{ marginLeft: '8px' }}><Maximize size={16} /></button>
        </div>
      </div>

      <div
        className="org-chart-canvas"
        ref={containerRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <div
          className="canvas-inner"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transition: isDragging ? 'none' : 'transform 0.1s ease-out'
          }}
        >
          {hierarchyData.map((rootNode) => (
            <div key={rootNode.id} className="org-tree-root">
              <Tree
                lineWidth={'2px'}
                lineColor={'#94a3b8'}
                lineBorderRadius={'5px'}
                lineHeight={'30px'}
                label={<EmployeeNode employee={rootNode} expandedNodes={expandedNodes} toggleNode={toggleNode} />}
              >
                {expandedNodes[rootNode.id] !== false && renderChildren(rootNode.children)}
              </Tree>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrgChart;

