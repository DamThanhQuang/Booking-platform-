import { Booking } from 'src/bookings/entities/booking.entity';
import { Review } from 'src/reviews/entities/review.entity';
import { User } from 'src/users/entities/user.entity';
import { Wishlist } from 'src/wishlist/entities/wishlist.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Index,
} from 'typeorm';

/**
 * Enum loại phòng
 */
export enum RoomType {
  ENTIRE_PLACE = 'entire_place', // thuê toàn bộ nhà/căn hộ
  PRIVATE_ROOM = 'private_room', // phòng riêng
  SHARED_ROOM = 'shared_room',   // phòng ở chung
  HOTEL_ROOM = 'hotel_room',     // phòng khách sạn
}

/**
 * Enum trạng thái phòng
 */
export enum RoomStatus {
  ACTIVE = 'active',              // đang hoạt động
  INACTIVE = 'inactive',          // tạm tắt
  PENDING_REVIEW = 'pending_review', // chờ admin duyệt
  SUSPENDED = 'suspended',        // bị khóa
}

@Entity('rooms')

@Index(['city']) // tìm phòng theo thành phố
@Index(['latitude', 'longitude']) // tìm phòng theo vị trí (map search)
@Index(['pricePerNight']) // filter theo giá
@Index(['hostId']) // lấy danh sách phòng của host
export class Room {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 200 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'enum', enum: RoomType, default: RoomType.ENTIRE_PLACE })
  roomType: RoomType;

  @Column({ type: 'enum', enum: RoomStatus, default: RoomStatus.ACTIVE })
  status: RoomStatus;

  @Column({ length: 255 })
  address: string;

  @Column({ length: 100 })
  city: string;

  /**
   * Quận / huyện
   */
  @Column({ length: 100 })
  district: string;

  /**
   * Quốc gia
   */
  @Column({ length: 100 })
  country: string;

  /**
   * Vĩ độ (GPS)
   */
  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  latitude: number;

  /**
   * Kinh độ (GPS)
   */
  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  longitude: number;

  //Price
  @Column({ type: 'decimal', precision: 12, scale: 2 })
  pricePerNight: number;

  /**
   * Giá cuối tuần (nếu có)
   */
  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  weekendPrice: number;

  /**
   * Phí dọn phòng
   */
  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  cleaningFee: number;

  /**
   * Phí dịch vụ
   */
  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  serviceFee: number;

  /**
   * Số đêm tối thiểu phải đặt
   */
  @Column({ default: 0 })
  minNights: number;

  /**
   * Số đêm tối đa có thể đặt
   */
  @Column({ nullable: true })
  maxNights: number;

  // ======================
  // Sức chứa
  // ======================

  /**
   * Số khách tối đa
   */
  @Column({ default: 1 })
  maxGuests: number;

  /**
   * Số phòng ngủ
   */
  @Column({ default: 1 })
  bedrooms: number;

  /**
   * Số giường
   */
  @Column({ default: 1 })
  beds: number;

  /**
   * Số phòng tắm
   */
  @Column({ default: 1 })
  bathrooms: number;

  /**
   * Danh sách tiện nghi
   */
  @Column({ type: 'jsonb', default: '[]' })
  amenities: string[];

  /**
   * Danh sách hình ảnh phòng
   */
  @Column({ type: 'jsonb', default: '[]' })
  images: {
    url: string;
    caption?: string;
    isPrimary: boolean;
    order: number;
  }[];

  /**
   * Quy định của phòng
   */
  @Column({ type: 'jsonb', nullable: true })
  houseRules: {
    checkInTime: string;
    checkOutTime: string;
    smokingAllowed: boolean;
    petsAllowed: boolean;
    partiesAllowed: boolean;
    quietHours?: string;
  };

  // Thống kê (denormalized)
  /**
   * Rating trung bình
   */
  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  avgRating: number;

  /**
   * Tổng số review
   */
  @Column({ default: 0 })
  totalReviews: number;

  /**
   * Tổng số booking
   */
  @Column({ default: 0 })
  totalBookings: number;

  /**
   * Phòng nổi bật
   */
  @Column({ default: false })
  isFeatured: boolean;

  /**
   * Phòng đang trending
   */
  @Column({ default: false })
  isTrending: boolean;

  /**
   * ID của host (user sở hữu phòng)
   */
  @Column({ nullable: true })
  hostId: string;

  // @ManyToOne(() => User, (user) => user.rooms, { onDelete: 'SET NULL' })
  // @JoinColumn({ name: 'hostId' })
  // host: User;

  // @CreateDateColumn()
  // createdAt: Date;

  // @UpdateDateColumn()
  // updatedAt: Date;

  // // Relations
  // @OneToMany(() => Booking, (booking) => booking.room)
  // bookings: Booking[];

  // @OneToMany(() => Review, (review) => review.room)
  // reviews: Review[];

  // @OneToMany(() => Wishlist, (wishlist) => wishlist.room)
  // wishlists: Wishlist[];
}