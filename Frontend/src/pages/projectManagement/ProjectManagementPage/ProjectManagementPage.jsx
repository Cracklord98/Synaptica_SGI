import { useState, useEffect, useCallback } from "react";
import { Calculator, CalendarDays, ArrowRight } from "lucide-react";
import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
  Tag,
  Space,
  Row,
  Col,
  Statistic,
  Progress,
  message,
  Tooltip,
  Tabs,
  Avatar,
  List,
  Popconfirm,

  Empty,
  Descriptions,
  Badge,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  TeamOutlined,
  ProjectOutlined,
  ClockCircleOutlined,
  BarChartOutlined,
  FolderOpenOutlined,
  CheckCircleOutlined,
  SyncOutlined,
  PauseCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import dayjs from "dayjs";
import "dayjs/locale/es";

import ProjectService from "../../../api/project.api";
import { getAllEmployees } from "../../../api/employee.api";
import ActivityService from "../../../api/activity.api";
import { getEstimationsByProject } from "../../../api/estimation.api";
import "./ProjectManagementPage.scss";

dayjs.locale("es");

const { TextArea } = Input;
const { TabPane } = Tabs;

const COLORS = [
  "#1890ff",
  "#52c41a",
  "#faad14",
  "#f5222d",
  "#722ed1",
  "#13c2c2",
  "#eb2f96",
  "#fa8c16",
];

const PROJECT_STATUSES = [
  {
    value: "active",
    label: "Activo",
    color: "processing",
    icon: <SyncOutlined spin />,
  },
  {
    value: "completed",
    label: "Completado",
    color: "success",
    icon: <CheckCircleOutlined />,
  },
  {
    value: "on_hold",
    label: "En Pausa",
    color: "warning",
    icon: <PauseCircleOutlined />,
  },
  {
    value: "cancelled",
    label: "Cancelado",
    color: "error",
    icon: <CloseCircleOutlined />,
  },
];

const ASSIGNMENT_ROLES = [
  { value: "lead", label: "Líder" },
  { value: "developer", label: "Desarrollador" },
  { value: "analyst", label: "Analista" },
  { value: "tester", label: "Tester" },
  { value: "consultant", label: "Consultor" },
  { value: "other", label: "Otro" },
];

const ProjectManagementPage = () => {
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectDetails, setProjectDetails] = useState(null);
  const [projectEstimations, setProjectEstimations] = useState([]);
  const [teamDashboard, setTeamDashboard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [assignModalVisible, setAssignModalVisible] = useState(false);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [activeTab, setActiveTab] = useState("projects");
  const [form] = Form.useForm();
  const [assignForm] = Form.useForm();

  // Load projects
  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const [projectsRes, employeesRes] = await Promise.all([
        ProjectService.getProjectsWithAssignments(),
        getAllEmployees(),
      ]);
      setProjects(projectsRes);
      setEmployees(employeesRes);
    } catch (error) {
      console.error("Error loading projects:", error);
      message.error("Error al cargar los proyectos");
    } finally {
      setLoading(false);
    }
  }, []);

  // Load team dashboard
  const loadTeamDashboard = useCallback(async () => {
    try {
      const startDate = dayjs().subtract(30, "days").format("YYYY-MM-DD");
      const endDate = dayjs().format("YYYY-MM-DD");
      const dashboardRes = await ActivityService.getTeamDashboard(
        startDate,
        endDate,
      );
      setTeamDashboard(dashboardRes);
    } catch (error) {
      console.error("Error loading team dashboard:", error);
    }
  }, []);

  // Load project details
  const loadProjectDetails = useCallback(async (projectId) => {
    try {
      const [details, estimations] = await Promise.all([
        ProjectService.getProjectDetails(projectId),
        getEstimationsByProject(projectId)
      ]);
      setProjectDetails(details);
      setProjectEstimations(estimations);
    } catch (error) {
      console.error("Error loading project details:", error);
      message.error("Error al cargar detalles del proyecto");
    }
  }, []);

  useEffect(() => {
    loadProjects();
    loadTeamDashboard();
  }, [loadProjects, loadTeamDashboard]);

  useEffect(() => {
    if (selectedProject) {
      loadProjectDetails(selectedProject.id);
    }
  }, [selectedProject, loadProjectDetails]);

  // Handle form submission
  const handleSubmit = async (values) => {
    try {
      const projectData = {
        ...values,
        startDate: values.startDate?.format("YYYY-MM-DD"),
        endDate: values.endDate?.format("YYYY-MM-DD"),
      };

      if (editingProject) {
        await ProjectService.updateProject(editingProject.id, projectData);
        message.success("Proyecto actualizado correctamente");
      } else {
        await ProjectService.createProject(projectData);
        message.success("Proyecto creado correctamente");
      }

      setModalVisible(false);
      setEditingProject(null);
      form.resetFields();
      loadProjects();
    } catch (error) {
      console.error("Error saving project:", error);
      const errorMsg = error.response?.data?.error || error.response?.data || error.message;
      message.error(`Error al guardar: ${typeof errorMsg === 'string' ? errorMsg : JSON.stringify(errorMsg)}`);
    }
  };

  // Handle assignment
  const handleAssign = async (values) => {
    try {
      const assignmentData = {
        ...values,
        startDate: values.startDate?.format("YYYY-MM-DD"),
        endDate: values.endDate?.format("YYYY-MM-DD"),
      };

      await ProjectService.assignEmployee(selectedProject.id, assignmentData);
      message.success("Empleado asignado correctamente");
      setAssignModalVisible(false);
      assignForm.resetFields();
      loadProjectDetails(selectedProject.id);
      loadProjects();
    } catch (error) {
      console.error("Error assigning employee:", error);
      const errorMsg = error.response?.data?.error || error.response?.data || error.message;
      message.error(`Error al asignar empleado: ${typeof errorMsg === 'string' ? errorMsg : JSON.stringify(errorMsg)}`);
    }
  };



  // Handle remove assignment
  const handleRemoveAssignment = async (assignmentId) => {
    try {
      await ProjectService.removeAssignment(assignmentId);
      message.success("Asignación eliminada");
      loadProjectDetails(selectedProject.id);
      loadProjects();
    } catch (error) {
      console.error("Error removing assignment:", error);
      message.error("Error al eliminar asignación");
    }
  };

  // Open edit modal
  const openEditModal = (project) => {
    setEditingProject(project);
    form.setFieldsValue({
      ...project,
      startDate: project.startDate ? dayjs(project.startDate) : null,
      endDate: project.endDate ? dayjs(project.endDate) : null,
    });
    setModalVisible(true);
  };

  // Project table columns
  const columns = [
    {
      title: "Proyecto",
      dataIndex: "name",
      key: "name",
      width: 250,
      render: (name, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
             <Avatar shape="square" size="large" style={{ backgroundColor: COLORS[record.id % COLORS.length] }}>
                {name.charAt(0)}
             </Avatar>
             <div>
                <a onClick={() => setSelectedProject(record)} style={{ fontWeight: 600, fontSize: '15px' }}>{name}</a>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{record.clientName}</div>
             </div>
        </div>
      ),
    },
    {
      title: "Estado",
      dataIndex: "status",
      key: "status",
      width: 140,
      render: (status) => {
        const statusInfo = PROJECT_STATUSES.find((s) => s.value === status);
        return (
          <Tag icon={statusInfo?.icon} color={statusInfo?.color} style={{ borderRadius: '12px', padding: '2px 10px' }}>
            {statusInfo?.label || status}
          </Tag>
        );
      },
    },
    {
      title: "Equipo",
      dataIndex: "assignments",
      key: "team",
      width: 150,
      render: (assignments) => (
        <Avatar.Group maxCount={3} size="small">
          {assignments?.map((a, index) => (
            <Tooltip key={a.id || index} title={a.employeeName}>
              <Avatar
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              >
                {a.employeeName?.charAt(0)}
              </Avatar>
            </Tooltip>
          ))}
        </Avatar.Group>
      ),
    },
    {
      title: "Progreso ($)",
      dataIndex: "budgetHours",
      key: "budgetHours",
      width: 180,
      render: (hours, record) => {
          const used = record.assignments?.reduce((acc, curr) => acc + (curr.assignedHours || 0), 0) || 0;
          const percent = hours ? Math.round((used / hours) * 100) : 0;
          return (
              <div style={{ width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '2px' }}>
                      <span>{used}h / {hours}h</span>
                      <span>{percent}%</span>
                  </div>
                  <Progress percent={percent} size="small" showInfo={false} strokeColor={percent > 100 ? '#ff4d4f' : '#1890ff'} />
              </div>
          );
      },
    },
    {
      title: "Fechas",
      key: "period",
      width: 200,
      render: (_, record) => (
        <div style={{ fontSize: '13px' }}>
          <div><CalendarDays size={12} style={{ marginRight: 6, opacity: 0.6 }}/>
            {record.startDate ? dayjs(record.startDate).format("D MMM") : "N/A"} 
            <ArrowRight size={12} style={{ margin: '0 6px', opacity: 0.4 }}/>
            {record.endDate ? dayjs(record.endDate).format("D MMM") : "..."}
          </div>
        </div>
      ),
    },
    {
      title: "",
      key: "actions",
      width: 80,
      fixed: "right",
      render: (_, record) => (
        <Space>
          <Tooltip title="Editar">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={(e) => { e.stopPropagation(); openEditModal(record); }}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  // Render project details panel
  const renderProjectDetails = () => {
    if (!selectedProject || !projectDetails) {
      return (
        <Empty
          description="Seleccione un proyecto para ver los detalles"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      );
    }

    const totalAssignedHours =
      projectDetails.assignments?.reduce(
        (sum, a) => sum + (a.assignedHours || 0),
        0,
      ) || 0;
    const hoursProgress =
      projectDetails.budgetHours > 0
        ? Math.round((totalAssignedHours / projectDetails.budgetHours) * 100)
        : 0;

    return (
      <div className="project-details">
        <div className="details-header">
          <div>
            <h2>{projectDetails.name}</h2>
            <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                <Badge status={projectDetails.status === 'active' ? 'processing' : 'default'} />
                <span className="client-name">Cliente: <strong>{projectDetails.clientName}</strong></span>
            </div>
          </div>
          <Space>
            <Button icon={<EditOutlined/>} onClick={() => openEditModal(projectDetails)}>Editar</Button>
          </Space>
        </div>

        {projectDetails.description && (
             <div className="description">{projectDetails.description}</div>
        )}

        <Row gutter={16} className="project-stats">
          <Col span={10}>
             <Statistic 
                title="Presupuesto" 
                value={projectDetails.budgetHours || 0} 
                suffix="h" 
                valueStyle={{ fontSize: '20px' }}
             />
             <Statistic 
                title="Consumido" 
                value={totalAssignedHours} 
                suffix="h" 
                valueStyle={{ fontSize: '20px', marginTop: '16px' }}
             />
          </Col>
          <Col span={14} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Progress
              type="circle"
              percent={hoursProgress}
              size={100}
              strokeColor={hoursProgress > 100 ? '#ff4d4f' : '#f1a323'}
              format={percent => (
                  <div style={{ color: 'var(--text-primary)' }}>
                      <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{percent}%</div>
                      <div style={{ fontSize: '12px', opacity: 0.7 }}>Usado</div>
                  </div>
              )}
            />
          </Col>
        </Row>

        <Descriptions column={1} size="small" bordered style={{ marginBottom: '24px' }}>
            <Descriptions.Item label="Inicio">{dayjs(projectDetails.startDate).format('D MMMM YYYY')}</Descriptions.Item>
            <Descriptions.Item label="Fin Estimado">{projectDetails.endDate ? dayjs(projectDetails.endDate).format('D MMMM YYYY') : 'Sin definir'}</Descriptions.Item>
        </Descriptions>

        <div className="estimations-section">
          <h3><Calculator size={18} style={{marginRight: 8}}/> Estimaciones</h3>
          {projectEstimations.length > 0 ? (
             <Table 
               dataSource={projectEstimations} 
               rowKey="id" 
               pagination={false} 
               size="small"
               showHeader={false}
               columns={[
                 { dataIndex: 'createdAt', render: d => <span style={{fontSize:'12px', color:'var(--text-secondary)'}}>{dayjs(d).format('DD/MM/YY')}</span> },
                 { dataIndex: 'totalAdjustedHours', render: h => <strong>{h?.toFixed(0)}h</strong> },
                 { dataIndex: 'riskLevel', align: 'right', render: (risk) => {
                    const color = risk === 'critical' ? 'red' : risk === 'high' ? 'orange' : risk === 'medium' ? 'gold' : 'green';
                    return <Tag color={color}>{risk}</Tag>;
                 }},
               ]} 
             />
          ) : (
            <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-secondary)', background: 'rgba(0,0,0,0.02)', borderRadius: '6px' }}>
                No hay estimaciones registradas
            </div>
          )}
        </div>

        <div className="team-section">
          <div className="section-header">
            <h3><TeamOutlined style={{ marginRight: 8 }}/> Equipo</h3>
            <Button type="link" onClick={() => setAssignModalVisible(true)} size="small">Gestionar</Button>
          </div>

          <List
            dataSource={projectDetails.assignments || []}
            renderItem={(assignment) => (
              <List.Item
                actions={[
                    <Popconfirm 
                        key={`remove-${assignment.id}`} 
                        title="Remover?" 
                        onConfirm={() => handleRemoveAssignment(assignment.id)}
                    >
                        <Button type="text" danger icon={<CloseCircleOutlined />} size="small" />
                    </Popconfirm>
                ]}
              >
                <List.Item.Meta
                  avatar={
                    <Avatar style={{ backgroundColor: COLORS[assignment.employeeName?.length % COLORS.length] }} size="small">
                      {assignment.employeeName?.charAt(0)}
                    </Avatar>
                  }
                  title={<span style={{fontSize: '13px'}}>{assignment.employeeName}</span>}
                  description={
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <Tag style={{ margin: 0, width: 'fit-content', fontSize: '10px' }}>{assignment.role}</Tag>
                        <span style={{ fontSize: '11px' }}>{assignment.assignedHours}h asignadas</span>
                     </div>
                  }
                />
              </List.Item>
            )}
          />
        </div>
      </div>
    );
  };

  // Render dashboard
  const renderDashboard = () => {
    // Prepare data for charts
    const projectDistribution = projects
      .map((p, index) => ({
        name: p.name,
        hours:
          p.assignments?.reduce((sum, a) => sum + (a.assignedHours || 0), 0) ||
          0,
        color: COLORS[index % COLORS.length],
      }))
      .filter((p) => p.hours > 0);

    const statusDistribution = PROJECT_STATUSES.map((status) => ({
      name: status.label,
      value: projects.filter((p) => p.status === status.value).length,
    })).filter((s) => s.value > 0);

    const employeeHours = teamDashboard?.byEmployee || [];

    return (
      <div className="dashboard-section">
        <Row gutter={[16, 16]}>
          <Col span={6}>
            <Card>
              <Statistic
                title="Total Proyectos"
                value={projects.length}
                prefix={<ProjectOutlined />}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="Proyectos Activos"
                value={projects.filter((p) => p.status === "active").length}
                valueStyle={{ color: "#1890ff" }}
                prefix={<SyncOutlined />}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="Empleados Asignados"
                value={
                  new Set(
                    projects.flatMap(
                      (p) => p.assignments?.map((a) => a.employeeId) || [],
                    ),
                  ).size
                }
                prefix={<TeamOutlined />}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="Total Horas Presupuesto"
                value={projects.reduce(
                  (sum, p) => sum + (p.budgetHours || 0),
                  0,
                )}
                suffix="h"
                prefix={<ClockCircleOutlined />}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col span={12}>
            <Card title="Distribución de Horas por Proyecto">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={projectDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name.substring(0, 10)}... ${(percent * 100).toFixed(
                        0,
                      )}%`
                    }
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="hours"
                  >
                    {projectDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </Col>

          <Col span={12}>
            <Card title="Proyectos por Estado">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={statusDistribution}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip />
                  <Bar dataKey="value" fill="#1890ff">
                    {statusDistribution.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col span={24}>
            <Card title="Horas por Empleado (Últimos 30 días)">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={employeeHours} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="employeeName" type="category" width={150} />
                  <RechartsTooltip />
                  <Bar
                    dataKey="totalHours"
                    fill="#52c41a"
                    name="Horas Totales"
                  />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </Col>
        </Row>

        {/* Team Allocation Table */}
        <Card title="Asignación de Equipo" style={{ marginTop: 16 }}>
          <Table
            dataSource={employees
              .map((emp) => {
                const empProjects = projects.filter((p) =>
                  p.assignments?.some((a) => a.employeeId === emp.id),
                );
                const totalHours = empProjects.reduce((sum, p) => {
                  const assignment = p.assignments?.find(
                    (a) => a.employeeId === emp.id,
                  );
                  return sum + (assignment?.assignedHours || 0);
                }, 0);

                return {
                  key: emp.id,
                  employeeName: `${emp.firstName} ${emp.lastName}`,
                  projects: empProjects,
                  totalHours,
                  projectCount: empProjects.length,
                };
              })
              .filter((e) => e.projectCount > 0)}
            columns={[
              {
                title: "Empleado",
                dataIndex: "employeeName",
                key: "employeeName",
                width: 200,
              },
              {
                title: "Proyectos",
                dataIndex: "projects",
                key: "projects",
                render: (projects) => (
                  <Space wrap>
                    {projects.map((p) => (
                      <Tag key={p.id} color="blue">
                        {p.name}
                      </Tag>
                    ))}
                  </Space>
                ),
              },
              {
                title: "Horas Asignadas",
                dataIndex: "totalHours",
                key: "totalHours",
                width: 150,
                render: (hours) => `${hours} h`,
              },
              {
                title: "# Proyectos",
                dataIndex: "projectCount",
                key: "projectCount",
                width: 120,
              },
            ]}
            pagination={false}
          />
        </Card>
      </div>
    );
  };

  return (
    <div className="project-management-page">
      <div className="page-header">
        <h1>
          <FolderOpenOutlined /> Gestión de Proyectos
        </h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingProject(null);
            form.resetFields();
            setModalVisible(true);
          }}
        >
          Nuevo Proyecto
        </Button>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane
          tab={
            <span>
              <ProjectOutlined /> Proyectos
            </span>
          }
          key="projects"
        >
          <Card>
            <Table
              columns={columns}
              dataSource={projects}
              rowKey="id"
              loading={loading}
              scroll={{ x: 1100 }}
              pagination={{ pageSize: 10 }}
              onRow={(record) => ({
                onClick: () => {
                  setSelectedProject(record);
                  setDetailsModalVisible(true);
                },
                className: selectedProject?.id === record.id ? "selected-row" : "",
                style: { cursor: 'pointer' },
              })}
            />
          </Card>

          {/* Project Details Modal */}
          <Modal
            title={null}
            open={detailsModalVisible}
            onCancel={() => setDetailsModalVisible(false)}
            footer={null}
            width={640}
            destroyOnClose
          >
            {renderProjectDetails()}
          </Modal>
        </TabPane>

        <TabPane
          tab={
            <span>
              <BarChartOutlined /> Dashboard
            </span>
          }
          key="dashboard"
        >
          {renderDashboard()}
        </TabPane>
      </Tabs>

      {/* Project Modal */}
      <Modal
        title={editingProject ? "Editar Proyecto" : "Nuevo Proyecto"}
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          setEditingProject(null);
          form.resetFields();
        }}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            status: "active",
            budgetHours: 40,
          }}
        >
          <Form.Item
            name="name"
            label="Nombre del Proyecto"
            rules={[{ required: true, message: "Ingrese el nombre" }]}
          >
            <Input placeholder="Nombre del proyecto" />
          </Form.Item>

          <Form.Item
            name="clientName"
            label="Cliente"
            rules={[{ required: true, message: "Ingrese el cliente" }]}
          >
            <Input placeholder="Nombre del cliente" />
          </Form.Item>

          <Form.Item name="description" label="Descripción">
            <TextArea rows={3} placeholder="Descripción del proyecto" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="startDate" label="Fecha de Inicio">
                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="endDate" label="Fecha de Fin">
                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="status"
                label="Estado"
                rules={[{ required: true }]}
              >
                <Select
                  options={PROJECT_STATUSES.map((s) => ({
                    value: s.value,
                    label: s.label,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="budgetHours" label="Horas Presupuestadas">
                <InputNumber min={0} style={{ width: "100%" }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {editingProject ? "Actualizar" : "Crear"}
              </Button>
              <Button
                onClick={() => {
                  setModalVisible(false);
                  setEditingProject(null);
                  form.resetFields();
                }}
              >
                Cancelar
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Assign Employee Modal */}
      <Modal
        title="Asignar Empleado al Proyecto"
        open={assignModalVisible}
        onCancel={() => {
          setAssignModalVisible(false);
          assignForm.resetFields();
        }}
        footer={null}
        width={500}
      >
        <Form
          form={assignForm}
          layout="vertical"
          onFinish={handleAssign}
          initialValues={{
            role: "developer",
            assignedHours: 40,
            isActive: true,
          }}
        >
          <Form.Item
            name="employeeId"
            label="Empleado"
            rules={[{ required: true, message: "Seleccione un empleado" }]}
          >
            <Select
              placeholder="Seleccione un empleado"
              showSearch
              optionFilterProp="children"
              options={employees.map((e) => ({
                value: e.id,
                label: `${e.firstName} ${e.lastName}`,
              }))}
            />
          </Form.Item>

          <Form.Item name="role" label="Rol" rules={[{ required: true }]}>
            <Select options={ASSIGNMENT_ROLES} />
          </Form.Item>

          <Form.Item name="assignedHours" label="Horas Asignadas">
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="startDate" label="Fecha de Inicio">
                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="endDate" label="Fecha de Fin">
                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                Asignar
              </Button>
              <Button
                onClick={() => {
                  setAssignModalVisible(false);
                  assignForm.resetFields();
                }}
              >
                Cancelar
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ProjectManagementPage;
