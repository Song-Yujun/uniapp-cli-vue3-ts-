<template>
	<!-- 1. 占位容器：动态绑定总高度，防止下方内容钻到导航栏下面 -->
	<view class="header-placeholder" :style="{ height: totalHeight + 'px' }">
		
		<!-- 2. 固定容器 -->
		<view 
			class="header-fixed-box" 
			:style="{ 
				backgroundColor: bgColor || 'var(--nav-bg)', 
				transition: 'all 0.3s'
			}"
		>
			<!-- 状态栏占位：适配不同机型刘海 -->
			<view :style="{ height: statusBarHeight + 'px' }"></view>

			<!-- 导航内容行：左中右布局 -->
			<view class="nav-row" :style="{ height: navBarHeight + 'px' }">
				<!-- 左侧：返回按钮 -->
				<view class="nav-left" @tap="handleBack">
					<slot name="left">
						<uni-icons 
							v-if="showBack" 
							type="left" 
							size="24" 
							:color="textColor || 'var(--nav-text)'"
						></uni-icons>
					</slot>
				</view>

				<!-- 中间：标题 -->
				<view class="nav-title" :style="{ color: textColor || 'var(--nav-text)' }">
					<slot name="title">{{ title }}</slot>
				</view>

				<!-- 右侧：按钮或胶囊避让区 -->
				<view 
					class="nav-right" 
					:style="{ 
						color: textColor || 'var(--nav-text)', 
						paddingRight: capsulePadding + 'px' 
					}"
				>
					<slot name="right">
						<text class="right-text" @tap="onRightClick">{{ rightText }}</text>
					</slot>
				</view>
			</view>

			<!-- 扩展插槽内容：例如报销金额展示区 -->
			<view id="content-row" class="header-content">
				<slot name="content"></slot>
			</view>
		</view>
	</view>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, getCurrentInstance, watch } from "vue";

interface Props {
	title?: string;
	rightText?: string;
	showBack?: boolean;
	bgColor?: string;
	textColor?: string;
}

const props = withDefaults(defineProps<Props>(), {
	title: "",
	rightText: "",
	showBack: true,
	bgColor: "", // 默认为空，走 CSS 变量
	textColor: "", // 默认为空，走 CSS 变量
});

const emit = defineEmits<{
	(e: "back"): void;
	(e: "rightClick"): void;
}>();

// 响应式尺寸
const statusBarHeight = ref<number>(20);
const navBarHeight = ref<number>(44);
const capsulePadding = ref<number>(10);
const totalHeight = ref<number>(64);

const instance = getCurrentInstance();

/**
 * 计算导航栏各项高度
 */
const calculateHeight = () => {
	const sysInfo = uni.getSystemInfoSync();
	
	// 状态栏高度处理
	statusBarHeight.value = sysInfo.statusBarHeight || 0;
	// #ifdef H5
	if (statusBarHeight.value === 0) statusBarHeight.value = 10; // H5 兜底防止顶格
	// #endif

	// 微信小程序胶囊适配
	// #ifdef MP-WEIXIN
	const menuButton = uni.getMenuButtonBoundingClientRect();
	navBarHeight.value = (menuButton.top - statusBarHeight.value) * 2 + menuButton.height;
	capsulePadding.value = sysInfo.screenWidth - menuButton.left + 10;
	// #endif

	// 核心：计算包含插槽在内的总高度
	nextTick(() => {
		const query = uni.createSelectorQuery().in(instance);
		query
			.select("#content-row")
			.boundingClientRect((data) => {
				const slotHeight = (data as UniApp.NodeInfo)?.height || 0;
				totalHeight.value = statusBarHeight.value + navBarHeight.value + slotHeight;
			})
			.exec();
	});
};

// 监听内容变化（如果插槽内容通过 v-if 切换，需要重新计算高度）
watch(() => props.title, () => calculateHeight());

onMounted(() => {
	calculateHeight();
	// 针对暗黑模式切换可能引起插槽高度变化的补偿计算
	setTimeout(() => calculateHeight(), 100); 
});

const handleBack = () => {
	if (props.showBack) {
		const pages = getCurrentPages();
		if (pages.length > 1) {
			uni.navigateBack();
		} else {
			uni.reLaunch({ url: "/pages/index/index" });
		}
	}
	emit("back");
};

const onRightClick = () => {
	emit("rightClick");
};
</script>

<style lang="scss" scoped>
.header-placeholder {
	width: 100%;
	/* 过渡动画防止高度抖动 */
	transition: height 0.3s; 
}

.header-fixed-box {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	z-index: 998;
	/* 默认背景色从变量取 */
	background-color: var(--nav-bg); 
}

.nav-row {
	display: flex;
	align-items: center;
	position: relative;
	width: 100%;

	.nav-left {
		min-width: 100rpx;
		padding-left: 30rpx;
		display: flex;
		align-items: center;
		z-index: 10;
		height: 100%;
		
		&:active {
			opacity: 0.6;
		}
	}

	.nav-title {
		position: absolute;
		left: 50%;
		transform: translateX(-50%);
		width: 45%;
		text-align: center;
		font-size: 34rpx;
		font-weight: bold;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.nav-right {
		flex: 1;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		z-index: 10;
		height: 100%;

		.right-text {
			font-size: 28rpx;
			padding: 10rpx 20rpx;
			
			&:active {
				opacity: 0.6;
			}
		}
	}
}

.header-content {
	width: 100%;
	/* 确保内部内容高度能被准确计算 */
	overflow: hidden; 
}
</style>