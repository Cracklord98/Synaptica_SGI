import { useState, useEffect, useCallback, useContext } from "react";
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
  Tabs,
  Row,
  Col,
  Statistic,
  message,
  Tooltip,
  Calendar,
  Badge,
  Popconfirm,
  Switch,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CalendarOutlined,
  ProjectOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ClockCircleOutlined,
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
  ResponsiveContainer,
} from "recharts";
import dayjs from "dayjs";
import weekOfYear from "dayjs/plugin/weekOfYear";
import isoWeek from "dayjs/plugin/isoWeek";
import "dayjs/locale/es";

import { useAuth } from "../../../hooks/useAuth";
import { ThemeContext } from "../../../context/ThemeContext";
import ActivityService, {
  ACTIVITY_TYPES,
  ACTIVITY_STATUSES,
  ACTIVITY_PRIORITIES,
} from "../../../api/activity.api";
import ProjectService from "../../../api/project.api";
import "./ActivityTrackingPage.scss";

dayjs.extend(weekOfYear);
dayjs.extend(isoWeek);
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
];

const ActivityTrackingPage = () => {
  const { theme, isDark } = useContext(ThemeContext) || { theme: "light", isDark: false };
  const [activities, setActivities] = useState([]);
  const [projects, setProjects] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [activeTab, setActiveTab] = useState("weekly");
  const [projectApplies, setProjectApplies] = useState(false);
  const [form] = Form.useForm();

  const { getUserRole } = useAuth();
  const userRole = getUserRole();

  // Load initial data
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const isAdmin = userRole === "manager" || userRole === "superusuario";
      const activityFetch = isAdmin 
        ? ActivityService.getAllActivities() 
        : ActivityService.getMyActivities();

      const [activitiesRes, projectsRes, statsRes] =
        await Promise.all([
          activityFetch,
          ProjectService.getAllProjects(),
          ActivityService.getActivityStatistics(),
        ]);

      setActivities(activitiesRes);
      setProjects(projectsRes);
      setStatistics(statsRes);
    } catch (error) {
      console.error("Error loading data:", error);
      message.error("Error al cargar los datos");
    } finally {
      setLoading(false);
    }
  }, [userRole]);

  const loadMonthlyData = useCallback(async () => {
    try {
      const monthlyRes = await ActivityService.getMonthlyTracking(
        null,
        selectedDate.year(),
        selectedDate.month() + 1,
      );
      // Se asume que monthlyRes se usará en el futuro o se descarta si no se necesita en el estado
      console.log("Monthly data loaded:", monthlyRes);
    } catch (error) {
      console.error("Error loading monthly data:", error);
    }
  }, [selectedDate]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (activeTab === "monthly") {
      loadMonthlyData();
    }
  }, [activeTab, loadMonthlyData]);

  // Handle form submission
  const handleSubmit = async (values) => {
    try {
      const activityData = {
        ...values,
        scheduledDate: values.scheduledDate.format("YYYY-MM-DD"),
        dueDate: values.dueDate?.format("YYYY-MM-DD"),
        projectId: values.projectId || null,
      };

      if (editingActivity) {
        await ActivityService.updateActivity(editingActivity.id, activityData);
        message.success("Actividad actualizada correctamente");
      } else {
        await ActivityService.createActivity(activityData);
        message.success("Actividad creada correctamente");
      }

      setModalVisible(false);
      setEditingActivity(null);
      form.resetFields();
      loadData();
    } catch (error) {
      console.error("Error saving activity:", error);
      message.error("Error al guardar la actividad");
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await ActivityService.deleteActivity(id);
      message.success("Actividad eliminada correctamente");
      loadData();
    } catch (error) {
      console.error("Error deleting activity:", error);
      message.error("Error al eliminar la actividad");
    }
  };

  // Handle status change
  const handleStatusChange = async (id, status) => {
    try {
      await ActivityService.updateActivityStatus(id, status);
      message.success("Estado actualizado");
      loadData();
    } catch (error) {
      console.error("Error updating status:", error);
      message.error("Error al actualizar el estado");
    }
  };

  // Open edit modal
  const openEditModal = (activity) => {
    setEditingActivity(activity);
    setProjectApplies(!!activity.projectId);
    form.setFieldsValue({
      ...activity,
      scheduledDate: dayjs(activity.scheduledDate),
      dueDate: activity.dueDate ? dayjs(activity.dueDate) : null,
    });
    setModalVisible(true);
  };

  // Table columns
  const columns = [
    {
      title: "Título",
      dataIndex: "title",
      key: "title",
      width: 200,
      ellipsis: true,
    },
    {
      title: "Tipo",
      dataIndex: "activityType",
      key: "activityType",
      width: 120,
      render: (type) => {
        const activityType = ACTIVITY_TYPES.find((t) => t.value === type);
        return <Tag color="blue">{activityType?.label || type}</Tag>;
      },
    },
    {
      title: "Proyecto",
      dataIndex: "projectName",
      key: "projectName",
      width: 150,
      ellipsis: true,
      render: (name) =>
        name || <span style={{ color: "#999" }}>Sin proyecto</span>,
    },
    {
      title: "Fecha",
      dataIndex: "scheduledDate",
      key: "scheduledDate",
      width: 120,
      render: (date) => dayjs(date).format("DD/MM/YYYY"),
    },
    {
      title: "Vencimiento",
      dataIndex: "dueDate",
      key: "dueDate",
      width: 120,
      render: (date, record) => {
        if (!date) return "-";
        const isOverdue = record.isOverdue;
        const daysRemaining = record.daysRemaining;
        return (
          <Space>
            <span>{dayjs(date).format("DD/MM/YYYY")}</span>
            {isOverdue ? (
              <Tag color="red">Vencida</Tag>
            ) : daysRemaining <= 2 ? (
              <Tag color="orange">{daysRemaining}d</Tag>
            ) : (
              <Tag color="green">{daysRemaining}d</Tag>
            )}
          </Space>
        );
      },
    },
    {
      title: "Horas",
      key: "hours",
      width: 120,
      render: (_, record) => (
        <span>
          {record.actualHours || 0} / {record.estimatedHours} h
        </span>
      ),
    },
    {
      title: "Estado",
      dataIndex: "status",
      key: "status",
      width: 130,
      render: (status) => {
        const statusInfo = ACTIVITY_STATUSES.find((s) => s.value === status);
        return (
          <Tag color={statusInfo?.color}>{statusInfo?.label || status}</Tag>
        );
      },
    },
    {
      title: "Prioridad",
      dataIndex: "priority",
      key: "priority",
      width: 100,
      render: (priority) => {
        const priorityInfo = ACTIVITY_PRIORITIES.find(
          (p) => p.value === priority,
        );
        return (
          <Tag color={priorityInfo?.color}>
            {priorityInfo?.label || priority}
          </Tag>
        );
      },
    },
    {
      title: "Acciones",
      key: "actions",
      width: 150,
      fixed: "right",
      render: (_, record) => (
        <Space>
          <Tooltip title="Editar">
            <Button
              type="link"
              icon={<EditOutlined />}
              onClick={() => openEditModal(record)}
            />
          </Tooltip>
          <Select
            size="small"
            value={record.status}
            onChange={(value) => handleStatusChange(record.id, value)}
            style={{ width: 100 }}
            getPopupContainer={trigger => trigger.parentNode}
            options={ACTIVITY_STATUSES.map((s) => ({
              value: s.value,
              label: s.label,
            }))}
          />
          <Popconfirm
            title="¿Eliminar esta actividad?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button type="link" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // Render weekly calendar
  const renderWeeklyView = () => {
    const weekDays = [
      "Lunes",
      "Martes",
      "Miércoles",
      "Jueves",
      "Viernes",
      "Sábado",
      "Domingo",
    ];
    const weekStart = selectedDate.startOf("isoWeek");

    return (
      <div className="weekly-view">
        <div className="week-header">
          <Button
            onClick={() => setSelectedDate(selectedDate.subtract(1, "week"))}
          >
            ← Semana anterior
          </Button>
          <h3>
            Semana del {weekStart.format("DD/MM")} al{" "}
            {weekStart.add(6, "days").format("DD/MM/YYYY")}
          </h3>
          <Button onClick={() => setSelectedDate(selectedDate.add(1, "week"))}>
            Semana siguiente →
          </Button>
        </div>

        <div className="week-days">
          {weekDays.map((day, index) => {
            const currentDay = weekStart.add(index, "day");
            const dayActivities = activities.filter((a) =>
              dayjs(a.scheduledDate).isSame(currentDay, "day"),
            );
            const isToday = currentDay.isSame(dayjs(), "day");

            return (
              <div
                key={day}
                className={`day-column ${isToday ? "today" : ""}`}
              >
                <div className="day-header">
                  <strong>{day}</strong>
                  <span>{currentDay.format("DD")}</span>
                </div>
                <div className="day-activities">
                  {dayActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className={`activity-card ${activity.status}`}
                      onClick={() => openEditModal(activity)}
                    >
                      <div className="activity-title">{activity.title}</div>
                      <div className="activity-meta">
                        <Tag size="small">
                          {
                            ACTIVITY_TYPES.find(
                              (t) => t.value === activity.activityType,
                            )?.label
                          }
                        </Tag>
                        <span>{activity.estimatedHours}h</span>
                      </div>
                    </div>
                  ))}
                  <Button
                    type="dashed"
                    size="small"
                    icon={<PlusOutlined />}
                    onClick={() => {
                      setEditingActivity(null);
                      setProjectApplies(false);
                      form.resetFields();
                      form.setFieldsValue({ scheduledDate: currentDay });
                      setModalVisible(true);
                    }}
                    style={{ width: "100%", marginTop: 8 }}
                  >
                    Agregar
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Render monthly calendar
  const renderMonthlyView = () => {
    const dateCellRender = (value) => {
      const dayActivities = activities.filter((a) =>
        dayjs(a.scheduledDate).isSame(value, "day"),
      );

      return (
        <ul className="calendar-activities">
          {dayActivities.slice(0, 3).map((activity) => (
            <li key={activity.id}>
              <Badge
                status={
                  activity.status === "completed"
                    ? "success"
                    : activity.status === "in_progress"
                      ? "processing"
                      : activity.status === "blocked"
                        ? "error"
                        : "default"
                }
                text={activity.title}
              />
            </li>
          ))}
          {dayActivities.length > 3 && (
            <li>+ {dayActivities.length - 3} más</li>
          )}
        </ul>
      );
    };

    return (
      <Calendar
        dateCellRender={dateCellRender}
        value={selectedDate}
        onChange={setSelectedDate}
      />
    );
  };

  // Render statistics
  const renderStatistics = () => {
    if (!statistics) return null;

    const byTypeData =
      statistics.byType?.map((item, index) => ({
        name:
          ACTIVITY_TYPES.find((t) => t.value === item.type)?.label || item.type,
        value: item.totalHours,
        color: COLORS[index % COLORS.length],
      })) || [];

    const byStatusData = ACTIVITY_STATUSES.map((status) => ({
      name: status.label,
      value: activities.filter((a) => a.status === status.value).length,
    }));

    return (
      <Row gutter={[16, 16]} className="statistics-section">
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Actividades"
              value={statistics.totalActivities || activities.length}
              prefix={<ProjectOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Horas Totales"
              value={statistics.totalHours || 0}
              suffix="h"
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Completadas"
              value={activities.filter((a) => a.status === "completed").length}
              prefix={<CheckCircleOutlined style={{ color: "#52c41a" }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Pendientes"
              value={
                activities.filter(
                  (a) => a.status === "pending" || a.status === "in_progress",
                ).length
              }
              prefix={
                <ExclamationCircleOutlined style={{ color: "#faad14" }} />
              }
            />
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title={<span style={{ color: 'var(--text-primary)' }}>Horas por Tipo de Actividad</span>}>
            <ResponsiveContainer key={activeTab} width="100%" height={300}>
              <PieChart>
                <Pie
                  data={byTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => {
                    if (!name) return "";
                    const displayPercent = percent && !isNaN(percent) ? (percent * 100).toFixed(0) : "0";
                    return `${name} ${displayPercent}%`;
                  }}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {byTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: isDark ? "#1f1f1f" : "#ffffff",
                    borderColor: isDark ? "#303030" : "#cccccc",
                    borderRadius: "8px",
                    color: isDark ? "#ffffff" : "#000000"
                  }}
                  itemStyle={{ color: isDark ? "#ffffff" : "#000000" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title={<span style={{ color: 'var(--text-primary)' }}>Actividades por Estado</span>}>
            <ResponsiveContainer key={activeTab} width="100%" height={300}>
              <BarChart data={byStatusData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)"} />
                <XAxis dataKey="name" stroke={isDark ? "rgba(255, 255, 255, 0.45)" : "#555555"} />
                <YAxis stroke={isDark ? "rgba(255, 255, 255, 0.45)" : "#555555"} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: isDark ? "#1f1f1f" : "#ffffff",
                    borderColor: isDark ? "#303030" : "#cccccc",
                    borderRadius: "8px",
                    color: isDark ? "#ffffff" : "#000000"
                  }}
                  itemStyle={{ color: isDark ? "#ffffff" : "#000000" }}
                />
                <Bar dataKey="value" fill="#1890ff">
                  {byStatusData.map((entry, index) => (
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
    );
  };

  return (
    <div className="activity-tracking-page">
      <div className="page-header">
        <h1>
          <CalendarOutlined /> Tracking de Actividades
        </h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingActivity(null);
            setProjectApplies(false);
            form.resetFields();
            setModalVisible(true);
          }}
        >
          Nueva Actividad
        </Button>
      </div>

      {renderStatistics()}

      <Card className="main-card">
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <TabPane tab="Vista Semanal" key="weekly">
            {renderWeeklyView()}
          </TabPane>
          <TabPane tab="Vista Mensual" key="monthly">
            {renderMonthlyView()}
          </TabPane>
          <TabPane tab="Lista" key="list">
            <Table
              columns={columns}
              dataSource={activities}
              rowKey="id"
              loading={loading}
              scroll={{ x: 1200 }}
              pagination={{ pageSize: 10 }}
            />
          </TabPane>
        </Tabs>
      </Card>

      <Modal
        title={editingActivity ? "Editar Actividad" : "Nueva Actividad"}
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          setEditingActivity(null);
          form.resetFields();
        }}
        footer={null}
        width={700}
        zIndex={1200}
        className="project-management-modal"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            activityType: "project",
            status: "pending",
            priority: "medium",
            estimatedHours: 1,
            scheduledDate: dayjs(),
          }}
        >
          <Row gutter={16}>
            <Col span={16}>
              <Form.Item
                name="title"
                label="Título"
                rules={[{ required: true, message: "Ingrese el título" }]}
              >
                <Input placeholder="Título de la actividad" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="activityType"
                label="Tipo"
                rules={[{ required: true }]}
              >
                <Select getPopupContainer={trigger => trigger.parentNode} options={ACTIVITY_TYPES} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="description" label="Descripción">
            <TextArea rows={3} placeholder="Descripción de la actividad" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="¿Aplica a un proyecto?">
                <Switch
                  checked={projectApplies}
                  onChange={(checked) => {
                    setProjectApplies(checked);
                    if (!checked) {
                      form.setFieldsValue({ projectId: null });
                    }
                  }}
                  checkedChildren="Sí"
                  unCheckedChildren="No"
                />
              </Form.Item>
            </Col>
            {projectApplies && (
              <Col span={12}>
                <Form.Item 
                  name="projectId" 
                  label="Proyecto"
                  rules={[{ required: projectApplies, message: "Seleccione un proyecto" }]}
                >
                  <Select
                    allowClear
                    getPopupContainer={trigger => trigger.parentNode}
                    placeholder="Seleccione un proyecto"
                    options={projects.map((p) => ({
                      value: p.id,
                      label: p.name,
                    }))}
                  />
                </Form.Item>
              </Col>
            )}
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="status"
                label="Estado"
                rules={[{ required: true }]}
              >
                <Select
                  getPopupContainer={trigger => trigger.parentNode}
                  options={ACTIVITY_STATUSES.map((s) => ({
                    value: s.value,
                    label: s.label,
                  }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="priority"
                label="Prioridad"
                rules={[{ required: true }]}
              >
                <Select
                  getPopupContainer={trigger => trigger.parentNode}
                  options={ACTIVITY_PRIORITIES.map((p) => ({
                    value: p.value,
                    label: p.label,
                  }))}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="scheduledDate"
                label="Fecha Programada"
                rules={[{ required: true }]}
              >
                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" getPopupContainer={trigger => trigger.parentNode} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="dueDate" label="Fecha de Vencimiento">
                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" getPopupContainer={trigger => trigger.parentNode} />
              </Form.Item>
            </Col>
          </Row>
            <Col span={4}>
              <Form.Item
                name="estimatedHours"
                label="Horas Est."
                rules={[{ required: true }]}
              >
                <InputNumber
                  min={0.5}
                  max={24}
                  step={0.5}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
            <Col span={4}>
              <Form.Item name="actualHours" label="Horas Real">
                <InputNumber
                  min={0}
                  max={24}
                  step={0.5}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="comments" label="Comentarios">
            <TextArea rows={2} placeholder="Comentarios adicionales" />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {editingActivity ? "Actualizar" : "Crear"}
              </Button>
              <Button
                onClick={() => {
                  setModalVisible(false);
                  setEditingActivity(null);
                  form.resetFields();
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

export default ActivityTrackingPage;
